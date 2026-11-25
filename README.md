# React 앱 템플릿

하나의 저장소에서 여러 React + TypeScript 앱을 만들어 실습할 수 있습니다. 각 앱은 자체 소스 폴더를 가지며, Vite와 Tailwind CSS 설정 및 패키지 의존성은 공유합니다.

## 패키지 공유

`apps/` 아래의 모든 앱은 루트의 `package.json`을 공유합니다. 루트에서 `pnpm add <패키지명>`으로 추가한 패키지는 모든 앱에서 사용할 수 있습니다.

## 첫 앱 만들기

Node.js와 pnpm을 준비한 뒤, 아래의 `<저장소-URL>`을 GitHub에서 복사한 저장소 주소로 바꿔 실행하세요.

```sh
git clone <저장소-URL> react-app-template
cd react-app-template
pnpm install
pnpm new 01-counter
pnpm dev:01
```

터미널에 표시된 로컬 주소를 열고 `apps/01-counter/src/App.tsx`에서 첫 컴포넌트를 작성하세요.

## 앱 추가와 빌드

명령은 모두 저장소 루트에서 실행합니다. 새 앱을 추가할 때는 다음 번호를 사용하세요.

```sh
pnpm new 02-todo
pnpm dev:02
```

앱 이름은 숫자로 시작하고 영문, 숫자, 한글, 하이픈(`-`), 밑줄(`_`)을 사용할 수 있습니다. 생성기는 이름 앞의 숫자를 그대로 명령 이름에 사용합니다. 예를 들어 `01-todo`를 추가하면 기존 `dev:01`, `build:01`, `preview:01`이 새 앱을 가리키게 됩니다.

| 명령              | 동작                                                              |
| ----------------- | ----------------------------------------------------------------- |
| `pnpm dev:01`     | 첫 번째 예제 앱의 개발 서버를 실행합니다.                         |
| `pnpm build:01`   | 앱의 TypeScript 타입을 검사한 뒤 `dist/01-counter/`에 빌드합니다. |
| `pnpm preview:01` | 빌드한 앱을 로컬 서버에서 미리 봅니다.                            |
| `pnpm lint`       | 저장소 전체에 Oxlint를 실행합니다.                                |

## 저장소 구조

아래는 `pnpm new 01-counter`를 실행한 뒤의 구조입니다.

```text
react-app-template/
├── apps/
│   ├── _template/          # 새 앱을 만들 때 복사하는 원본
│   └── 01-counter/
│       ├── index.html
│       ├── public/
│       ├── src/
│       │   ├── App.tsx
│       │   ├── index.css
│       │   └── main.tsx
│       └── tsconfig.json
├── scripts/
│   └── new-app.mjs         # 앱 생성 및 실행 명령 등록
├── package.json
├── pnpm-lock.yaml
├── tsconfig.base.json
├── tsconfig.json
└── vite.config.ts
```

## 템플릿 수정

새 앱의 기본 화면이나 스타일을 바꾸려면 `apps/_template/src/App.tsx` 또는 `index.css`를 수정하세요. 템플릿 변경은 이후 생성하는 앱부터 반영됩니다. `src`에 새 파일을 추가해 모든 새 앱에 포함하려면 `scripts/new-app.mjs`에도 해당 파일의 복사 처리를 추가하세요.
