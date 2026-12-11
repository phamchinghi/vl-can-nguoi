import {
  createContext,
  useCallback,
  useContext,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react';
import { View, type ScrollViewInstance } from 'react-native';
import type { PostErrors, PostFieldName } from '../lib/validate-post-form';

type AnchorRegistry = (name: PostFieldName, y: number) => void;

const NOOP: AnchorRegistry = () => undefined;
const AnchorContext = createContext<AnchorRegistry>(NOOP);

export interface FieldScroll {
  scrollRef: RefObject<ScrollViewInstance | null>;
  register: AnchorRegistry;
  scrollToFirstError: (errors: PostErrors, order: readonly PostFieldName[]) => void;
}

interface ScrollTarget {
  scrollRef: RefObject<ScrollViewInstance | null>;
  positions: Map<PostFieldName, number>;
  errors: PostErrors;
  order: readonly PostFieldName[];
}

function hasError(errors: PostErrors) {
  return (name: PostFieldName) => Boolean(errors[name]);
}

function scrollToField({ scrollRef, positions, errors, order }: ScrollTarget): void {
  const first = order.find(hasError(errors));
  const y = first ? positions.get(first) : undefined;
  if (y !== undefined) scrollRef.current?.scrollTo({ y, animated: true });
}

// A3: cuộn tới trường lỗi đầu tiên theo thứ tự hiển thị.
export function useFieldScroll(): FieldScroll {
  const scrollRef = useRef<ScrollViewInstance | null>(null);
  const positions = useRef(new Map<PostFieldName, number>());
  const register = useCallback<AnchorRegistry>((name, y) => positions.current.set(name, y), []);
  const scrollToFirstError = useCallback(
    (errors: PostErrors, order: readonly PostFieldName[]) =>
      scrollToField({ scrollRef, positions: positions.current, errors, order }),
    [],
  );
  return { scrollRef, register, scrollToFirstError };
}

export function FieldAnchorProvider({
  register,
  children,
}: {
  register: AnchorRegistry;
  children: ReactNode;
}) {
  return <AnchorContext.Provider value={register}>{children}</AnchorContext.Provider>;
}

export function FieldAnchor({ name, children }: { name: PostFieldName; children: ReactNode }) {
  const register = useContext(AnchorContext);
  return <View onLayout={(event) => register(name, event.nativeEvent.layout.y)}>{children}</View>;
}
