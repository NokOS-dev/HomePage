# NokOS 홈페이지

NokOS MVP 공개에 맞춰 제품과 출시 정보를 제공하는 한국어 홈페이지다. 공개 일정, 기능, 다운로드 링크는 팀에서 확인한 정보만 사용한다. Vercel 프로젝트 연결과 배포는 작업 범위 밖이다.

## 이슈부터 PR까지

1. GitHub에서 해당 작업의 이슈와 완료 조건을 확인한다. 이슈가 없다면 작업용 브랜치를 만들기 전에 등록한다.
2. `git fetch origin` 후 `origin/develop`에서 `<type>/<issue-number>-<slug>` 브랜치를 만든다. 유형은 `feature`, `fix`, `docs`, `chore`를 사용한다.
3. 변경을 검증한 뒤 파일당 한 커밋을 만든다. 커밋 메시지에 이슈 번호를 포함한다. 예: `docs: 개발 절차를 정리한다 (#12)`.
4. 작업 브랜치를 push하고 `develop` 대상으로 PR을 연다. PR 본문에 `Refs #12` 형식으로 이슈를 연결하고 검증 결과를 기록한다. CI가 통과하면 `develop`에 병합한다.
5. 릴리스는 같은 저장소의 `develop`에서 `main`으로 보내는 별도 PR이다. 릴리스 PR은 merge commit을 사용한다. `@HP657`이 해당 PR의 최신 변경을 승인한 뒤에만 병합한다. 승인 전에는 자동 병합을 켜지 않는다.

`main`과 `develop`에 직접 push하거나 force-push하지 않는다. GitHub에서 PR 작성자와 승인자는 별도 계정이어야 하므로 `@HP657`이 승인할 릴리스 PR은 다른 권한 있는 계정으로 연다.

## 코드와 검증

- Node.js 버전은 `.node-version`, 패키지 설치는 `npm ci`를 따른다.
- Next.js App Router를 사용한다. Next.js API를 변경하기 전에 설치된 버전에 포함된 `node_modules/next/dist/docs/`를 확인한다.
- 로컬 확인은 `npm run dev`를 사용한다. 변경을 PR로 올리기 전에 `npm run lint`, `npm run typecheck`, `npm run build`를 실행한다.
- macOS 파일 감시 오류가 발생하면 `WATCHPACK_POLLING=true npm run dev -- --webpack`을 사용한다.
- 각 언어의 공개 문구는 `app/site-content.ts`, 패치 노트와 검증된 측정값은 `app/site-data.ts`에서 관리한다.

## Herdr 패널

기존 `NokOS-HomePage` 작업 공간의 현재 탭에서 패널을 나눈다. 이슈별 워크트리는 `git worktree`로 만들고, 분할한 패널의 시작 경로로 지정한다. 아래 명령은 프로젝트 루트에 열린 Herdr 패널에서 실행한다.

```sh
git fetch origin
nokos_worktree="$PWD/../NokOS-HomePage-12"
git worktree add -b feature/12-mvp-intro "$nokos_worktree" origin/develop
herdr pane split --current --direction right --cwd "$nokos_worktree" --no-focus
```

작업 패널에서 Codex에 이슈 번호, 작업 범위, 완료 조건을 전달한다. 이슈를 병렬로 진행할 때는 각 패널에서 해당 워크트리를 사용하고, 개발 서버가 여러 개라면 포트를 나눈다.
