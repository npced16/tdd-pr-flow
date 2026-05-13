---
name: tdd-pr-flow
description: 현재 작업 중인 저장소의 TDD (RED → GREEN → REFACTOR) 사이클, PR/CI 게이트, 커밋 컨벤션, 다크모드/디자인 토큰 규칙을 강제한다. 이 저장소의 GitHub Issue 를 처리하거나, 코드를 추가/수정/리팩토링하거나, 사용자가 "이슈", "PR", "커밋", "테스트 추가", "RED", "GREEN", "리팩토링", "CI", "커버리지" 같은 단어를 쓰거나, 새 기능을 어떻게 쪼갤지 계획할 때 반드시 이 스킬을 먼저 참조한다. 변경이 작아 보여도 건너뛰지 말 것 — 오타/주석/문서/설정/자산만 손대는 PR 만 TDD 사이클 생략 가능. 본 스킬은 저장소 루트에 `docs/tdd-rules.md` 또는 `.github/workflows/ci.yml` 가 있는 프로젝트에서 작업할 때 발동한다.
---

# TDD / PR / CI 플로우

이 저장소의 모든 코드 변경은 RED → GREEN → REFACTOR 사이클과 PR/CI 게이트를 따른다. Claude 는 작업 시작 전에 이 문서를 먼저 읽고, 아래 "실전 절차" 의 순서대로 진행한다.

---

## 0. 실전 절차 (Claude 가 따를 단계)

GitHub Issue 또는 코드 변경 요청을 받으면 다음 순서로 진행한다.

1. **분류**: 요청이 TDD 사이클 대상인지 판단 (아래 "예외" 참조). 예외가 아니면 사이클 진입.
2. **RED 단계**:
   - 변경하려는 행동 하나를 골라 실패하는 테스트를 먼저 작성한다.
   - 테스트 파일 위치/이름은 §2 규칙을 따른다.
   - 테스트 이름은 한국어 행동 서술.
   - 테스트가 실제로 실패함을 확인 (수동 또는 `npm run test -- <path>`).
   - 커밋: `test(<scope>): <행동> RED`
3. **GREEN 단계**:
   - 그 테스트만 통과시키는 **최소** 구현. 추가 추상화/일반화 금지.
   - 다른 테스트가 깨지지 않는지 확인.
   - 커밋: `feat(<scope>): ...` 또는 `fix(<scope>): ...` (GREEN)
4. **REFACTOR 단계** (필요 시):
   - 외부 동작 변경 없이 정리.
   - 추가 테스트가 필요해지면 RED 로 복귀 (사이클 새로 돌리기).
   - 커밋: `refactor(<scope>): ...`
5. **검증**: 로컬에서 PR/CI 게이트 명령을 모두 통과시킨 후에만 PR 생성:
   ```bash
   npm ci
   npm run lint
   npx tsc --noEmit
   npm run test:ci -- --coverage
   ```
6. **UI 변경 포함 시**: §6 다크모드/디자인 토큰 규칙 적용 + 다크모드 스모크 테스트 1건 이상.
7. **금지 사항** (§5) 위반 가능성이 있으면 멈추고 사용자에게 확인한다.

행동 하나 = 테스트 하나 = 한 사이클. 여러 행동이 필요한 이슈는 사이클을 반복한다.

---

## 1. 사이클 정의 (RED → GREEN → REFACTOR)

| 단계 | 목적 | 커밋 prefix | 비고 |
|---|---|---|---|
| **RED** | 실패하는 테스트 먼저 | `test:` | 1 행동 = 1 테스트, CI 빨강 확인 |
| **GREEN** | 테스트만 통과시키는 최소 구현 | `feat:` / `fix:` / `chore:` | 추가 추상화 금지 |
| **REFACTOR** | 동작 유지하며 정리 | `refactor:` | 외부 동작 변경 금지, 추가 테스트 필요 시 RED 로 복귀 |

### 예외 (TDD 사이클 생략 가능)

다음 변경만 포함된 PR 은 사이클을 생략할 수 있다. PR 본문 "사이클 생략 사유" 항목에 명기.

- 한 줄 오타 수정 / 주석 추가
- 비기능 변경: `.md`, 설정 파일 (`.json`, `.yml`, `*.config.*`)
- 자산 (이미지, 폰트) 추가

위에 해당하지 않으면 **무조건 사이클 진입**.

---

## 2. 테스트 파일 위치 / 이름 규칙

```
__tests__/
  <domain>/
    <subject>.test.ts(x)
```

| 도메인 | 위치 예 |
|---|---|
| 라이브러리 모듈 | `__tests__/lib/auth/storage.test.ts` |
| 화면 (스모크/통합) | `__tests__/screens/auth/LoginScreen.test.tsx` |
| 타입/헬퍼 | `__tests__/types/api.test.ts` |
| 인프라 (CI/툴링 메타) | `__tests__/infra/ci-gates.test.ts` |

테스트 이름은 한국어 행동 서술:

```ts
it('로그인 응답의 짧은 키를 긴 키로 정규화한다', () => {
  // ...
});
```

영문 BDD ("should ...") 금지. "~한다" 능동형 동사로 끝낸다.

---

## 3. 커밋 메시지 컨벤션

`<type>(<scope>): <요약>` 형태.

- **type**: `feat` / `fix` / `refactor` / `chore` / `test` / `docs` / `perf` / `style`
- **scope**: `auth` / `home` / `store` / `booking` / `payment` / `reservation` / `care` / `my` / `qr` / `navigation` / `ci` / `theme` / `infra`

사이클 단계와 매핑:

```
test(auth):     회원가입 폼 유효성 RED
feat(auth):     회원가입 폼 유효성 메시지 표시 (GREEN)
refactor(auth): 유효성 helper 분리
```

요약은 한국어, 50자 이내. 마침표 없음.

---

## 4. PR / CI 게이트

PR 생성 시 `.github/workflows/ci.yml` 가 다음을 자동 실행한다.

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run test:ci -- --coverage
```

**커버리지 임계치** (전역, `jest.config.js`):

| 메트릭 | 임계치 |
|---|---|
| lines | 60 |
| branches | 50 |
| functions | 55 |
| statements | 60 |

신규 도메인 모듈은 80% 이상 권장 (점진 상향).

로컬에서 위 4개 명령이 모두 통과한 후에만 PR 생성. Claude 가 PR 생성 작업을 도울 때는 이 게이트들을 먼저 통과시켰는지 사용자에게 확인한다.

---

## 5. 금지 사항

다음은 절대 하지 않는다. 사용자가 명시적으로 요청해도 일단 경고하고 멈춘다.

- `git commit --no-verify`, `--no-gpg-sign` 등으로 훅 우회
- 인프라 게이트 임의 제거 (lint, coverage, PR 템플릿). 회귀 시 `__tests__/infra/ci-gates.test.ts` 가 빨강을 띄운다 — 이 테스트를 변경/삭제하는 PR 은 별도 합의 필요.
- `--amend` 후 강제 푸시 (새 커밋 생성을 우선)

---

## 6. 다크모드 / 디자인 토큰 (UI 변경 필수)

UI 코드를 추가/수정할 때 항상 다음을 적용한다 (Issue #6, #7 참조). 이 저장소가 다크모드를 지원하는 경우에만 해당.

- `className` / 스타일에 raw hex (`#fff`, `#000000`) / `rgb(...)` / `rgba(...)` 직접 기입 금지
- 모든 색 클래스는 `<light> dark:<dark>` 페어로 작성
  ```tsx
  <View className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" />
  ```
- StatusBar / SafeArea / 오버레이 등 시스템 UI 요소가 colorScheme 에 따라 전환되는지 확인
- 다크 모드 스모크 테스트 1건 이상 추가:
  ```ts
  it('다크 모드에서 렌더된다', () => {
    setColorScheme('dark');
    render(<Screen />);
    // assertion
  });
  ```

색을 그대로 박아 넣을 수밖에 없는 상황 (예: 외부 차트 라이브러리 prop) 이라도, 가능한 한 디자인 토큰 변수로 추출해 전달한다.

---

## 7. Claude 가 자주 빠지는 함정

- **GREEN 단계에서 과한 일반화**: 테스트 하나를 통과시키려고 추상 클래스/제네릭/헬퍼를 미리 만들지 않는다. 두 번째 테스트가 등장한 뒤 REFACTOR 에서 한다.
- **테스트 후작성**: 구현부터 쓰고 테스트를 나중에 붙이는 건 RED 가 아니다. CI 가 빨강이었던 시점이 없으면 사이클 위반.
- **여러 행동을 한 테스트에 묶기**: `it('회원가입과 로그인이 동작한다')` 같이 두 행동을 한 테스트에 넣지 않는다.
- **다크모드 누락**: UI 작업 시 light 모드만 확인하고 PR 올리는 일 빈번. 다크 스모크 테스트로 강제.
- **사이클 생략 예외 확장 해석**: "이건 사실 거의 설정 같은 거니까..." 식 자기합리화 금지. 예외 목록은 §1 의 세 항목만.
