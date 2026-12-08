// Multibranch Pipeline: PR chỉ kiểm tra; develop -> Staging; main/tag -> Production sau duyệt tay (Giai đoạn 6.1).
pipeline {
  agent { docker { image 'node:22-bookworm' } }

  options {
    timestamps()
    disableConcurrentBuilds(abortPrevious: true)
    timeout(time: 30, unit: 'MINUTES')
  }

  environment {
    CI = 'true'
    COREPACK_ENABLE_DOWNLOAD_PROMPT = '0'
  }

  stages {
    stage('Cài đặt') {
      steps {
        sh 'corepack enable'
        sh 'pnpm install --frozen-lockfile'
        sh 'pnpm --filter @can-nguoi/api db:generate'
      }
    }

    stage('Kiểm tra') {
      parallel {
        stage('Lint') { steps { sh 'pnpm lint' } }
        stage('Kiểu TypeScript') { steps { sh 'pnpm typecheck' } }
        stage('Test') { steps { sh 'pnpm test' } }
      }
    }

    stage('Build') {
      steps { sh 'pnpm build' }
    }

    stage('Docker image') {
      when { anyOf { branch 'develop'; branch 'main'; buildingTag() } }
      steps {
        echo 'Khung: build image api và web (sẽ đẩy registry ở Giai đoạn 6.1)'
        sh 'docker build -f apps/api/Dockerfile -t can-nguoi-api:${BUILD_NUMBER} .'
        sh 'docker build -f apps/web/Dockerfile -t can-nguoi-web:${BUILD_NUMBER} .'
      }
    }

    stage('Staging') {
      when { branch 'develop' }
      steps { echo 'Giai đoạn 6.1: triển khai Staging và smoke test' }
    }

    stage('Production') {
      when { anyOf { branch 'main'; buildingTag() } }
      steps {
        input message: 'Duyệt triển khai Production?'
        echo 'Giai đoạn 6.3: triển khai Production'
      }
    }
  }
}
