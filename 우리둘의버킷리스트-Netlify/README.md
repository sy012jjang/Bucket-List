# 우리 둘의 버킷리스트

아이폰 화면에 맞춘 버킷리스트 웹앱입니다. 22곳의 정보, 지도 링크, 완료율, 방문 날짜와 추억 메모가 들어 있습니다.

## 바로 열어 보기 / 간단 배포 (기기별 저장)

- `public/index.html`을 브라우저에서 열어 보세요. 앱 기능은 기기별 브라우저 저장소에 저장됩니다.
- [Netlify Drop](https://app.netlify.com/drop)에 **public 폴더**를 끌어다 놓으면 공개 사이트 주소가 만들어집니다. 이 방식은 HTML과 아이콘만 배포하므로 서로의 체크 상태는 실시간 공유되지 않습니다.

## 두 아이폰 간 동기화 배포 (추천)

Netlify Functions + Netlify Blobs를 사용합니다. 별도의 DB 서비스나 개인 API 키는 필요하지 않습니다. Netlify 계정과 해당 서비스가 사용 가능한 플랜이 필요하며, 사용량 한도/요금은 계정을 확인하세요.

1. ZIP을 풀고 `public`, `netlify`, `package.json`, `netlify.toml`이 들어 있는 폴더의 내용을 GitHub **비공개 저장소**에 업로드합니다.
2. [Netlify](https://app.netlify.com/)에서 새 프로젝트를 만들고 GitHub 저장소를 가져옵니다(Import an existing project).
3. `netlify.toml`이 설정을 제공합니다. 빌드 명령은 `npm run build`, Publish directory는 `public`, Functions directory는 `netlify/functions`입니다. 배포를 실행합니다.
4. 배포된 `https://…netlify.app`을 Safari에서 열고 상단 **공유 → 공유방 만들기**를 누릅니다. 처음 만드는 기기의 기록이 공유방으로 복사됩니다.
5. 링크 복사 또는 공유하기를 누르고 카카오톡 등으로 아내분에게 비밀 초대 링크를 보내세요. 아내분이 그 링크로 열면 동일한 공유방에 들어옵니다. 같은 방에서 체크, 날짜, 메모가 자동 동기화됩니다(활성 화면에서 약 15초 간격으로 확인, 수정 시 즉시 전송). 오프라인 상태에서 수정한 내용은 기기에 대기했다가 다시 연결 시 전송됩니다.
6. 두 아이폰 각각 Safari의 공유 메뉴 → 홈 화면에 추가 → 추가를 누르면 앱처럼 실행할 수 있습니다. 처음에는 반드시 초대 링크로 열어 연결 여부를 확인해 주세요.

### GitHub 대신 Netlify CLI (컴퓨터에서)

Node.js 20 이상이 설치된 PC에서 ZIP을 푼 프로젝트 폴더를 연 후 다음 명령을 실행합니다.

```sh
npm install
npx netlify-cli login
npx netlify-cli deploy --prod --dir=public --functions=netlify/functions
```

기존 프로젝트를 선택하거나 새로운 프로젝트를 만듭니다. 배포 후 Functions가 정상 작동할 때에만 공유방 만들기가 표시됩니다. Netlify 서버에서 사용하는 Node/라이브러리 버전 및 서비스 한도에 따라 별도 설정이 필요할 수 있습니다.

## 개인정보 및 동기화

- 각 공유방의 초대 링크에는 서버에서 생성한 무작위 비밀 키가 들어 있습니다. 링크를 아는 사람은 읽고 고칠 수 있으니 공개하지 마세요. 로그인 또는 개별 사용자 권한 시스템은 아닙니다.
- 장소 목록은 공개 HTML에 포함되어 있습니다. 방문 기록과 메모는 방별로 서버에 저장됩니다. 민감한 개인 정보는 메모에 입력하지 않는 것을 권장합니다.
- 비밀 링크를 잃어버리면 다른 기기에서 공유방을 찾을 방법이 없으니 링크를 안전하게 보관하세요. 계정 단위 복구, 강제 공유 취소, 기록별 버전 복원 기능은 제공하지 않습니다.
- 다른 기기의 수정은 약 15초 이내(활성 화면) 갱신되며, 같은 기록의 같은 항목을 동시에 수정하면 마지막에 성공한 저장이 남습니다.
- 목적지/영업 일정은 전달받은 리스트에서 가져온 정보입니다. 장소의 정확한 영업 여부, 개화/재개관 일정을 방문 전에 확인하세요.

## 관련 공식 안내

- https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/
- https://docs.netlify.com/build/configure-builds/overview/
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/
- https://support.apple.com/guide/iphone/iphea86e5236/ios
