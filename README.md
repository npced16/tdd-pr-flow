# tdd-pr-flow

현재 작업 중인 저장소의 TDD (RED → GREEN → REFACTOR) 사이클, PR/CI 게이트, 커밋 컨벤션, 다크모드/디자인 토큰 규칙을 강제하는 Claude 스킬.

## 설치

### 1) 전역 설치 (권장)

```bash
npm i -g github:npced16/tdd-pr-flow
```

설치 직후 postinstall 이 자동으로 `~/.claude/skills/tdd-pr-flow/SKILL.md` 에 SKILL.md 를 복사한다.

> **주의**: `--ignore-scripts` 옵션을 사용하면 postinstall 이 실행되지 않는다.
> 그 경우 아래 명령으로 수동 설치:
> ```bash
> tdd-pr-flow install
> ```

### 2) 일회성 설치 (npx)

```bash
npx github:npced16/tdd-pr-flow install
```

### 3) 수동 설치

```bash
git clone https://github.com/npced16/tdd-pr-flow.git
cd tdd-pr-flow
node bin/cli.js install
```

## 확인

```bash
tdd-pr-flow status
```

출력 예:
```
installed: true
path:      /Users/<you>/.claude/skills/tdd-pr-flow/SKILL.md
```

설치 후 Claude Code 가 실행 중이면 재시작해야 새 스킬을 인식한다.

## 업데이트

```bash
npm i -g github:npced16/tdd-pr-flow
```

또는

```bash
tdd-pr-flow install
```

기존 파일을 덮어쓴다.

## 제거

```bash
tdd-pr-flow uninstall
npm un -g tdd-pr-flow
```

## CLI

```
tdd-pr-flow <command>

Commands:
  install       SKILL.md 를 ~/.claude/skills/tdd-pr-flow/ 에 복사 (있으면 덮어쓰기)
  uninstall     ~/.claude/skills/tdd-pr-flow/ 제거
  status        설치 여부와 경로 출력
  where         설치 경로만 출력
  help          도움말
```

## 발동 조건

이 스킬은 다음 상황에서 자동으로 참조된다.

- 저장소 루트에 `docs/tdd-rules.md` 또는 `.github/workflows/ci.yml` 가 있을 때
- 사용자가 "이슈", "PR", "커밋", "테스트 추가", "RED", "GREEN", "리팩토링", "CI", "커버리지" 같은 단어를 사용할 때
- 새 기능을 어떻게 쪼갤지 계획할 때

자세한 규칙은 `SKILL.md` 참조.

## 라이선스

MIT
