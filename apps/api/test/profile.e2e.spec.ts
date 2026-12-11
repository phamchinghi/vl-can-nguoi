import request from 'supertest';
import {
  ActiveJobsAction,
  AUTH_LIMITS,
  ErrorCode,
  FieldErrorCode,
  JobStatus,
  MESSAGES,
  UserRole,
  type ChangeRoleResult,
  type ProfileView,
} from '@can-nguoi/shared';
import { buildJob } from './support/employer-jobs-harness';
import { createProfileHarness, loginProfile, type ProfileHarness } from './support/profile-harness';
import { AREA_ID, CATEGORY_ID } from './support/posting-harness';

const PROFILE = '/api/me/profile';
const ROLE = '/api/me/role';
const OK = 200;
const BAD_REQUEST = 400;
const UNAUTHORIZED = 401;
const TOO_MANY = 429;
const FACEBOOK_OK = 'https://facebook.com/quan.gio.bien';

const VALID_UPDATE = {
  displayName: 'Quán Gió Biển',
  areaId: AREA_ID,
  zaloPhone: '0912345678',
  facebookUrl: FACEBOOK_OK,
  interestCategoryIds: [CATEGORY_ID],
  interestAreaIds: [AREA_ID],
};

interface Session {
  h: ProfileHarness;
  token: string;
  userId: string;
}

type Route = [method: 'get' | 'put' | 'post', path: string];

function call(s: Session, route: Route, body: object = {}): request.Test {
  const [method, path] = route;
  const agent = request(s.h.app.getHttpServer())[method](path);
  return agent.set('Authorization', `Bearer ${s.token}`).send(body);
}

async function open(role: UserRole): Promise<Session> {
  const h = await createProfileHarness();
  return { h, ...(await loginProfile(h, role)) };
}

function seedActiveJobs(s: Session, count: number): void {
  for (let index = 0; index < count; index += 1) {
    const record = buildJob({ id: `job-${index}`, ownerId: s.userId, status: JobStatus.Active });
    s.h.jobs.seed({ record });
  }
}

describe('Hồ sơ (FN-03)', () => {
  let s: Session;

  afterEach(async () => {
    await s.h.app.close();
  });

  it('cần đăng nhập', async () => {
    s = await open(UserRole.Seeker);
    const res = await request(s.h.app.getHttpServer()).get(PROFILE);
    expect(res.status).toBe(UNAUTHORIZED);
  });

  it('xem hồ sơ của chính mình, có số điện thoại để xem', async () => {
    s = await open(UserRole.Seeker);
    const res = await call(s, ['get', PROFILE]);
    const body = res.body as ProfileView;
    expect(res.status).toBe(OK);
    expect(body.phone).toBe('0911000001');
    expect(body.role).toBe(UserRole.Seeker);
    expect(body.interestCategoryIds).toEqual([]);
  });

  it('sửa hồ sơ rồi xem lại thấy đã lưu, kèm ngành và khu vực quan tâm', async () => {
    s = await open(UserRole.Seeker);
    const saved = await call(s, ['put', PROFILE], VALID_UPDATE);
    expect(saved.status).toBe(OK);
    const body = (await call(s, ['get', PROFILE])).body as ProfileView;
    expect(body.displayName).toBe(VALID_UPDATE.displayName);
    expect(body.facebookUrl).toBe(FACEBOOK_OK);
    expect(body.zaloPhone).toBe(VALID_UPDATE.zaloPhone);
    expect(body.interestCategoryIds).toEqual([CATEGORY_ID]);
  });

  it('AC-01: liên kết Facebook của trang web khác bị báo lỗi và không lưu', async () => {
    s = await open(UserRole.Seeker);
    const res = await call(s, ['put', PROFILE], {
      ...VALID_UPDATE,
      facebookUrl: 'https://evil.com/x',
    });
    expect(res.status).toBe(BAD_REQUEST);
    expect(res.body.details[0].field).toBe('facebookUrl');
    expect(res.body.details[0].code).toBe(FieldErrorCode.JobFacebookInvalid);
    const body = (await call(s, ['get', PROFILE])).body as ProfileView;
    expect(body.facebookUrl).toBeNull();
  });

  it('A1: khu vực hoặc ngành không thuộc danh mục thì không lưu', async () => {
    s = await open(UserRole.Seeker);
    const badArea = await call(s, ['put', PROFILE], { ...VALID_UPDATE, areaId: 'khong-co' });
    const badCategory = await call(s, ['put', PROFILE], {
      ...VALID_UPDATE,
      interestCategoryIds: ['khong-co'],
    });
    expect(badArea.status).toBe(BAD_REQUEST);
    expect(badCategory.status).toBe(BAD_REQUEST);
    expect(badCategory.body.details[0].field).toBe('interestCategoryIds');
  });

  it('chọn quá 5 ngành bị từ chối', async () => {
    s = await open(UserRole.Seeker);
    const many = ['1', '2', '3', '4', '5', '6'];
    const res = await call(s, ['put', PROFILE], { ...VALID_UPDATE, interestCategoryIds: many });
    expect(res.status).toBe(BAD_REQUEST);
    expect(res.body.details[0].code).toBe(FieldErrorCode.InterestCategoriesTooMany);
  });
});

describe('Đổi vai trò (FN-03)', () => {
  let s: Session;

  afterEach(async () => {
    await s.h.app.close();
  });

  it('người tìm việc chuyển sang người tuyển, hồ sơ phản ánh vai trò mới', async () => {
    s = await open(UserRole.Seeker);
    const res = await call(s, ['post', ROLE], { role: UserRole.Employer });
    expect((res.body as ChangeRoleResult).user.role).toBe(UserRole.Employer);
    const profile = (await call(s, ['get', PROFILE])).body as ProfileView;
    expect(profile.role).toBe(UserRole.Employer);
  });

  it('hồ sơ người tuyển cho biết số tin đang tuyển (A2)', async () => {
    s = await open(UserRole.Employer);
    seedActiveJobs(s, 2);
    const profile = (await call(s, ['get', PROFILE])).body as ProfileView;
    expect(profile.activeJobCount).toBe(2);
  });

  it('AC-02: chọn Giữ tin thì 2 tin vẫn Đang tuyển', async () => {
    s = await open(UserRole.Employer);
    seedActiveJobs(s, 2);
    await call(s, ['post', ROLE], {
      role: UserRole.Seeker,
      activeJobsAction: ActiveJobsAction.Keep,
    });
    expect(s.h.jobs.get('job-0').status).toBe(JobStatus.Active);
    expect(s.h.jobs.get('job-1').status).toBe(JobStatus.Active);
  });

  it('A2: chọn Đóng tất cả tin thì các tin chuyển sang Đã tuyển đủ', async () => {
    s = await open(UserRole.Employer);
    seedActiveJobs(s, 2);
    const body = { role: UserRole.Seeker, activeJobsAction: ActiveJobsAction.Close };
    const res = await call(s, ['post', ROLE], body);
    expect((res.body as ChangeRoleResult).user.role).toBe(UserRole.Seeker);
    expect(s.h.jobs.get('job-0').status).toBe(JobStatus.Filled);
    expect(s.h.jobs.get('job-1').status).toBe(JobStatus.Filled);
  });

  it('A3: đổi quá 3 lần trong 24 giờ thì bị từ chối kèm đúng thông báo', async () => {
    s = await open(UserRole.Seeker);
    const roles = [UserRole.Employer, UserRole.Seeker, UserRole.Employer];
    expect(roles).toHaveLength(AUTH_LIMITS.roleChangesPerDay);
    for (const role of roles) {
      expect((await call(s, ['post', ROLE], { role })).status).toBe(OK);
    }
    const res = await call(s, ['post', ROLE], { role: UserRole.Seeker });
    expect(res.status).toBe(TOO_MANY);
    expect(res.body.code).toBe(ErrorCode.RoleChangeLimitReached);
    expect(res.body.message).toBe(MESSAGES.errors[ErrorCode.RoleChangeLimitReached]);
  });

  it('chọn lại đúng vai trò hiện tại không tốn lượt đổi', async () => {
    s = await open(UserRole.Seeker);
    for (let index = 0; index <= AUTH_LIMITS.roleChangesPerDay; index += 1) {
      const res = await call(s, ['post', ROLE], { role: UserRole.Seeker });
      expect(res.status).toBe(OK);
    }
  });

  it('quản trị viên không đổi vai trò bằng API này', async () => {
    s = await open(UserRole.Admin);
    const res = await call(s, ['post', ROLE], { role: UserRole.Employer });
    expect(res.status).toBe(403);
  });
});
