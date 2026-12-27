# NokOS 홈페이지

NokOS MVP 공개에 맞춰 제품 소개와 출시 소식을 제공하기 위한 홈페이지 개발 저장소입니다.

## 로컬 개발

Node.js 버전은 [`.node-version`](.node-version)에 명시되어 있습니다. 의존성을 설치한 뒤 [localhost:3000](http://localhost:3000)을 엽니다.

```sh
npm ci
npm run dev
```

macOS에서 파일 감시 오류가 발생하면 `WATCHPACK_POLLING=true npm run dev -- --webpack`으로 실행합니다.

```sh
npm run lint
npm run typecheck
npm run build
```

로컬 실행에 필요한 환경 변수는 없습니다.

## 페이지와 콘텐츠

한국어 페이지는 `app/(ko)/`, 영어 페이지는 `app/en/`에 있습니다. 메뉴 이름과 각 언어의 문구는 [`app/site-content.ts`](app/site-content.ts)에서 관리합니다.

[`app/site-data.ts`](app/site-data.ts)의 `patchNotes`에 버전, 공개일, 한국어·영어 변경 사항을 최신순으로 등록합니다. `performanceMetrics`에는 검증한 측정값을 각 항목에 명시된 단위로 입력합니다.

## 이슈와 브랜치

1. GitHub 이슈에 목표와 완료 조건을 작성합니다.
2. `origin/develop`을 기준으로 이슈 번호가 들어간 브랜치를 만듭니다. 예를 들어 이슈 `#12`의 기능 작업은 `feature/12-mvp-intro`를 사용합니다.
3. 작업 브랜치에서 커밋하고 `develop`을 대상으로 PR을 엽니다. PR 본문에 `Refs #12`와 검증 결과를 기록합니다. CI가 통과하면 `develop`에 병합합니다.
4. 출시할 때 `develop` → `main` PR을 열고 `@HP657`의 승인을 받은 최신 변경을 merge commit으로 병합합니다. 승인자가 PR을 직접 승인할 수 있도록 다른 권한 있는 계정에서 릴리스 PR을 엽니다.

Codex는 [AGENTS.md](AGENTS.md)의 저장소 지침을 따릅니다.

## Herdr에서 Codex 실행

저장소 루트에서 `herdr`를 실행합니다. 이미 Herdr 창에 있다면 프로젝트 터미널에서 아래 명령을 실행합니다. 예시는 이미 등록된 이슈 `#12`의 워크트리를 열고 그 안에서 Codex를 시작합니다.

```sh
git fetch origin
nokos_worktree=$(herdr worktree create --cwd "$PWD" --base origin/develop \
  --branch feature/12-mvp-intro --label 'NokOS #12' --no-focus)
```

새 작업 공간을 열어 `codex`를 실행하고 이슈 링크와 완료 조건을 전달합니다. CLI로 시작하려면 워크트리를 만든 원래 제어 pane에서 `jq`로 새 pane의 ID를 읽어 Codex를 시작합니다.

```sh
nokos_issue_pane=$(printf '%s\n' "$nokos_worktree" | jq -er '.result.root_pane.pane_id')
herdr agent start nokos-12 --kind codex --pane "$nokos_issue_pane"
```

서로 다른 이슈를 동시에 진행할 때는 각자 워크트리에서 설치와 검증을 실행합니다. 개발 서버를 여러 개 실행할 때는 `npm run dev -- --port 3001`처럼 포트를 나눕니다. [Herdr 자동화 문서](https://herdr.dev/tui/docs/agent-automation/)
