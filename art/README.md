# BIG STEPS, TINY DOOR — Art assets v1

제작: Dot 게임디렉터, 2026-12-28 KST. 기존에 동일 프로젝트를 위해 직접 생성한 디자인 보드(big-steps-tiny-door-design-v1.png)를 참고해 OpenAI 이미지 생성 도구로 새로 제작. 특정 작가, 유명 캐릭터, 게임 그래픽, 외부 무료/유료 어셋을 가져오지 않았다.

- home-hero.webp: 홈 일러스트(1448×1086, 웹용). 제목과 버튼은 기존 HTML로 유지, 이 이미지는 본문 가운데 전체 폭 히어로로 사용. home-hero.png는 원본.
- sprite-sheet.png: 4×4 소스 시트(1261×1247, RGBA). sprites/의 16개 PNG는 원본을 기계적으로 분리한 투명 에셋, sprite-manifest.json에 원본 좌표 기록.
- chick.png는 동일한 PNG에 CSS transform(scale) 적용: 작음 약 0.55, 큼 1.0, bottom center 기준. 실제 플레이판은 격자와 클릭 영역 변화 없이 그림만 교체.
- narrow-gate.png는 기본 수평 울타리 두 줄; 세로 방향은 90도 회전.
- hedge는 벽 타일, cracked-wall은 기존 부서지는 벽, pressure-plate는 발판, door-closed/door-open은 문 상태. 발판 위 상자는 plate 위에 crate 레이어를 올림. 구덩이 메워질 때 pit을 숨기고 기존 타일로 돌아감.
- apple-tree/bush/daisy/stone은 지도 및 배경 데코 전용(게임판의 통행 가능 여부와 혼동되지 않도록).
- 모든 PNG는 투명 배경, object-fit:contain. 44px 이하에서도 명확한지 확인. 배경 아이보리 #FFF7E8, 세이지 #A8BF83, 딥그린 #304A36. 현재 코드의 크기 상태·충돌·타일 좌표·힌트 로직·세이브는 손대지 말 것.
- 홈 일러스트는 큰 병아리/작은 병아리의 순차적인 행동을 한 화면에 함축한 그림이지 두 명 플레이를 뜻하지 않음.
- 라이선스/출처: AI 생성 아트(외부 에셋 미포함). OpenAI 이용 약관(https://openai.com/policies/row-terms-of-use/)은 적용 법률이 허용하는 범위에서 사용자와 OpenAI 사이의 출력물 소유를 사용자에게 귀속시키지만 출력물의 고유성·저작권 보호·제3자 권리 비침해를 보장하지는 않는다. 공개 전 유사 캐릭터/상표/스토어 정책은 별도로 점검하고 새 에셋 추가 시 출처·라이선스 문서를 유지할 것.
