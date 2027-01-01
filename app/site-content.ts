import type { Metadata } from 'next';

export type Locale = 'ko' | 'en';

export const pagePaths = {
  home: '/',
  install: '/install',
  hardware: '/hardware',
  patchNotes: '/patch-notes',
  performance: '/performance',
} as const;

export type SitePage = keyof typeof pagePaths;

export const sitePages = Object.keys(pagePaths) as SitePage[];

export const siteContent = {
  ko: {
    language: '한국어',
    navigation: '주 메뉴',
    home: {
      status: 'v0.3 MVP 검증 완료',
      title: 'NokOS',
      emphasis: '쿠버네티스',
      closing: '워커 노드용 OS',
      description: 'Rust로 작성한 불변 운영체제입니다. nokd에 컨테이너 런타임과 CRI 서버를 내장했습니다.',
      conformance: '적합성 테스트',
      conformanceResult: '통과',
      conformanceScope: 'x86_64 KVM 워커 2대',
      explore: '둘러보기',
      exploreHeading: '프로젝트 둘러보기',
      installStatus: 'VM 실행 가이드',
      notesStatus: 'PR별 변경 사항',
      performanceStatus: '예비 측정 결과',
      openPage: '페이지 열기',
    },
    pages: {
      home: {
        label: '메인',
        heading: 'NokOS',
        description: 'Rust로 작성한 불변 쿠버네티스 워커 노드용 운영체제입니다.',
      },
      install: {
        label: '설치',
        heading: '설치',
        description: '소스에서 이미지를 빌드해 x86_64 QEMU/KVM에서 실행하고, 기존 쿠버네티스 클러스터에 워커로 합류시킬 수 있습니다.',
      },
      hardware: {
        label: '하드웨어 지원',
        heading: '하드웨어 지원 범위',
        description: 'v0.3 MVP에서 검증한 가상 머신 구성과 장치별 검증 범위를 확인할 수 있습니다.',
      },
      patchNotes: {
        label: '패치 노트',
        heading: '패치 노트',
        description: 'NokOS에 반영된 변경 사항을 PR별로 확인하세요.',
      },
      performance: {
        label: '성능 지표',
        heading: '성능 지표',
        description: 'v0.3 MVP 검증 기간에 NokOS와 Talos 워커의 최초 Ready 시간과 노드 메모리 작업 집합을 비교했습니다.',
      },
    },
    notes: {
      back: '패치 노트 목록',
      changesHeading: '변경 사항',
      included: '반영 버전',
      source: 'GitHub에서 보기',
      196: {
        title: 'HostPort·리소스 변경·원격 실행 오류 수정',
        changes: [
          'HostPort에 들어온 트래픽이 해당 Pod까지 전달되도록 포트 매핑을 수정했습니다. Pod 교체 후에도 같은 포트를 다시 사용할 수 있습니다.',
          '컨테이너 리소스 제한을 변경하면 ContainerStatus가 cgroup과 프로세스에 실제로 적용된 값을 보고하도록 수정했습니다.',
          '기존 channel.k8s.io 바이너리 WebSocket으로도 명령을 실행할 수 있습니다. 이 방식에서는 표준 입력과 TTY를 지원하지 않습니다.',
          'x86_64 KVM 워커 2대에서 Kubernetes v1.37.4 적합성 테스트 462개를 모두 통과했습니다. 실패하거나 건너뛴 항목은 없습니다.',
        ],
      },
      193: {
        title: 'Job 정리 후 Pod 통계 조회 오류 수정',
        changes: [
          '완료된 Job을 정리한 뒤에도 다른 Pod의 통계를 계속 조회할 수 있도록 CRI 통계 처리를 수정했습니다.',
          'KVM에서 nokd와 kubelet을 차례로 재시작하고 기존 서버 Pod의 ID, Ready 상태와 서비스 연결을 확인했습니다.',
        ],
      },
      172: {
        title: '사용자 지정이 빠진 RunAsGroup 요청 처리',
        changes: [
          '실행 그룹만 지정하고 사용자 ID와 이름을 모두 생략한 컨테이너 생성 요청은 거부합니다.',
          '명시적으로 지정한 UID 0과 사용자 ID를 생략한 경우를 구별합니다.',
        ],
      },
      167: {
        title: 'CRI를 통한 런타임 메트릭 조회',
        changes: [
          '읽기 전용 수집 경로에서 CPU, 메모리, 스레드 수와 페이지 폴트 등 런타임 지표를 조회할 수 있습니다.',
          'CRI 클라이언트가 지표를 해석할 수 있도록 이름과 유형, 라벨 순서를 정의했습니다.',
        ],
      },
      159: {
        title: 'ExecSync 종료 후 남는 프로세스 정리',
        changes: [
          '터미널 없이 실행한 ExecSync 명령이 종료되면 런타임이 직접 자식 프로세스의 종료 상태를 회수합니다.',
          '강제 종료된 명령이 좀비 프로세스로 남아 Pod 정리가 지연되는 문제를 수정했습니다.',
        ],
      },
      188: {
        title: '공유 PID 환경의 명령 실행과 포트 전달 개선',
        changes: [
          '프로세스 ID 공간을 공유하는 Pod에서 ExecSync가 대상 네임스페이스에서 실행되도록 수정했습니다.',
          'PortForward가 해당 Pod의 네트워크를 사용하도록 하고, Pod가 정지한 후에는 새 연결을 거부합니다.',
        ],
      },
      163: {
        title: '하위 마운트까지 읽기 전용으로 설정',
        changes: [
          '재귀 읽기 전용 옵션을 사용하면 컨테이너에 연결한 경로 아래의 하위 마운트에도 쓰기 제한이 적용됩니다.',
          '읽기 전용이 아니거나 전파 방식이 private이 아닌 요청은 컨테이너를 만들기 전에 거부합니다.',
        ],
      },
      161: {
        title: '컨테이너 보조 그룹 정책 선택',
        changes: [
          '기본 정책인 Merge는 이미지에 정의된 사용자 그룹과 CRI 요청에서 지정한 보조 그룹을 합칩니다.',
          'Strict를 선택하면 이미지에서 가져온 보조 그룹을 자동으로 추가하지 않습니다.',
        ],
      },
      156: {
        title: '컨테이너 시작 직후 첫 종료 신호 유실 수정',
        changes: [
          '시작 직후 컨테이너의 PID 1이 아직 종료 신호를 받을 준비가 되지 않아 첫 SIGTERM을 놓치는 문제를 수정했습니다.',
          'CRI가 새 PID 네임스페이스를 만든 경우 시작 직후 최대 50ms 동안 준비 상태를 확인합니다.',
        ],
      },
      155: {
        title: '시작 직후 AppArmor 전환 중 Exec 실패 수정',
        changes: [
          '컨테이너 시작 직후 AppArmor 프로필 전환이 끝나기 전에 Exec 또는 ExecSync를 호출하면 실패하던 문제를 수정했습니다.',
          '초기 라벨이 unconfined인 경우 최대 250ms 동안 다시 확인합니다. 복구한 컨테이너는 저장된 정책과 즉시 대조합니다.',
        ],
      },
      152: {
        title: '공유 PID 네임스페이스의 초기 프로세스 관리',
        changes: [
          'Pod 안에서 여러 컨테이너가 프로세스 ID 공간을 공유할 때 사용할 PID 1 관리 기능을 런타임에 추가했습니다.',
          '내부 pod-init 명령으로 초기 프로세스의 시작, 상태 확인, 정지와 정리를 처리합니다.',
        ],
      },
      147: {
        title: '정지 요청이 취소된 뒤에도 컨테이너 종료 처리',
        changes: [
          'NRI를 사용하지 않는 환경에서 StopContainer 요청이 취소되면 강제 종료 단계까지 취소되던 문제를 수정했습니다.',
          '종료 유예 시간이 얼마 남지 않았을 때는 남은 시간에 맞춰 상태 확인 간격을 줄입니다.',
        ],
      },
      146: {
        title: '외부 NRI 플러그인 연동',
        changes: [
          '머신 설정의 nri.plugins에 등록한 플러그인이 Pod와 컨테이너의 수명 주기 이벤트를 받을 수 있습니다.',
          'nokd는 연결한 플러그인의 이름과 버전을 확인하고, 초기 동기화 단계에서 기존 Pod와 컨테이너 상태를 전달합니다.',
        ],
      },
      143: {
        title: 'CRI 컨테이너에 AppArmor 프로필 적용',
        changes: [
          '노드 이미지에 포함한 AppArmor 정책 묶음을 확인하고 허용된 프로필을 컨테이너에 적용합니다.',
          'ExecSync를 실행하거나 컨테이너 상태를 복구할 때 실제 적용된 라벨과 정책 묶음을 다시 확인합니다.',
        ],
      },
      129: {
        title: '로그 교체 후 컨테이너 출력 다시 연결',
        changes: [
          'kubelet이 로그 파일을 교체한 뒤 ReopenContainerLog로 새 파일을 열 수 있습니다.',
          '컨테이너를 재시작하지 않고 표준 출력과 표준 오류를 새 로그 파일에 이어서 기록합니다.',
        ],
      },
      127: {
        title: '실행 중인 컨테이너의 리소스 제한 변경',
        changes: [
          'kubelet이 UpdateContainerResources를 호출하면 내장 런타임이 실행 중인 컨테이너의 리소스 설정을 갱신합니다.',
          '제한 해제를 뜻하는 -1과 유효하지 않은 음수 값을 구분하도록 요청 처리를 개선했습니다.',
        ],
      },
      125: {
        title: '여러 Pod 샌드박스의 통계 조회',
        changes: [
          'ListPodSandboxStats로 조건에 맞는 여러 Pod의 통계를 한 번에 받을 수 있습니다.',
          '샌드박스 ID와 라벨을 함께 지정하면 모든 조건에 맞는 항목만 반환합니다.',
        ],
      },
      123: {
        title: 'Pod 단위 CPU·메모리 통계 조회',
        changes: [
          'PodSandboxStats가 Pod의 cgroup에서 CPU, 메모리, 프로세스 수와 리소스 압력 지표를 직접 읽습니다.',
          '전체 샌드박스 ID 또는 한 항목만 식별하는 접두사로 조회할 수 있습니다.',
        ],
      },
      120: {
        title: '실행 중인 컨테이너의 통계 일괄 조회',
        changes: [
          'ListContainerStats로 실행 중인 컨테이너를 ID, 샌드박스와 라벨 조건으로 필터링해 통계를 조회할 수 있습니다.',
          '수집 도중 삭제된 컨테이너는 건너뛰고 다른 수집 오류는 호출자에게 전달합니다.',
        ],
      },
      118: {
        title: '개별 컨테이너의 CPU·메모리 사용량 조회',
        changes: [
          'kubelet이 ContainerStats로 컨테이너 하나의 CPU와 메모리 사용량을 조회할 수 있습니다.',
          '런타임이 cgroup v2에서 읽은 값에 수집 시각과 컨테이너 식별 정보를 함께 담아 반환합니다.',
        ],
      },
      114: {
        title: '컨테이너 명령 실행과 포트 전달 지원',
        changes: [
          'CRI의 ExecSync와 Exec을 통해 컨테이너에서 명령을 실행하고 Attach로 실행 중인 프로세스의 입출력에 연결할 수 있습니다.',
          'nokd가 포트 전달 스트림을 처리해 kubectl port-forward로 Pod의 포트에 연결할 수 있습니다.',
        ],
      },
      112: {
        title: 'Flannel로 쿠버네티스 워커 연결',
        changes: [
          '설정 드라이브에 클러스터 정보를 넣고 부팅하면 kubelet이 내장 CRI 서버에 연결해 노드를 등록합니다. Flannel로 Pod 간 네트워크를 구성합니다.',
          'Kubernetes v1.37.4 시험 클러스터에서 Flannel v0.28.11과 nftables 모드의 kube-proxy를 사용했습니다.',
        ],
      },
      109: {
        title: '노드 이미지에 kubelet 통합',
        changes: [
          '노드 이미지에 정적으로 빌드한 kubelet을 포함했습니다. 머신 설정에 cluster 항목이 있으면 nokd가 kubelet 설정 파일을 만듭니다.',
          'nok-init이 kubelet을 감독하고 kubelet은 로컬 CRI 소켓에서 런타임 버전과 상태를 확인합니다.',
        ],
      },
      110: {
        title: 'CRI를 통한 컨테이너 생성과 관리',
        changes: [
          'kubelet이 내장 CRI 서버에 컨테이너 생성, 시작, 정지와 삭제를 요청할 수 있습니다.',
          '컨테이너는 Pod의 네트워크와 IPC 환경에 합류하고, 런타임은 이미지의 사용자 정보와 kubelet이 요청한 마운트를 적용합니다.',
        ],
      },
      107: {
        title: 'CRI 이미지 조회와 정리',
        changes: [
          'kubelet이 CRI로 이미지를 내려받고 목록과 상태를 조회하거나 이미지를 삭제할 수 있습니다.',
          '이미지 정리 시 컨테이너 스냅샷이 참조하는 레이어를 확인해 사용 중인 데이터를 보존합니다.',
        ],
      },
      104: {
        title: 'pause 컨테이너 없이 Pod 샌드박스 관리',
        changes: [
          '런타임이 별도 pause 컨테이너 없이 Pod의 네임스페이스를 관리합니다. CRI로 샌드박스를 생성하고 상태를 조회하거나 정지·삭제할 수 있습니다.',
          '샌드박스 정보를 디스크에 기록하고 nokd가 재시작할 때 다시 읽습니다.',
        ],
      },
      102: {
        title: 'CNI 플러그인으로 Pod 네트워크 구성',
        changes: [
          'CNI 1.1 실행기와 bridge, host-local, portmap 플러그인을 추가했습니다.',
          'bridge로 가상 네트워크를 연결하고 host-local로 IP 주소를 할당하며 portmap으로 호스트와 Pod 포트를 연결할 수 있습니다.',
        ],
      },
      98: {
        title: '쿠버네티스 워커용 마운트와 쓰기 경로 준비',
        changes: [
          '읽기 전용 루트 환경에서 kubelet이 사용할 쓰기 경로와 노드 식별 정보를 준비합니다.',
          '마운트 도우미가 kubelet의 mount와 umount 요청을 처리하고 바인드 마운트와 마운트 전파 설정을 지원합니다.',
        ],
      },
      101: {
        title: '내장 CRI 서버에서 런타임 정보 제공',
        changes: [
          'nokd에 Kubernetes CRI v1 요청을 처리하는 서버를 추가했습니다.',
          '클라이언트가 Version, Status, RuntimeConfig로 런타임 버전, 준비 상태와 cgroup 드라이버를 확인할 수 있습니다.',
        ],
      },
      84: {
        title: 'nokctl로 디버그 컨테이너 관리',
        changes: [
          'nokctl로 디버그용 이미지를 내려받아 실행하고, 실행 중인 컨테이너 목록과 로그를 확인하거나 컨테이너를 정지·삭제할 수 있습니다.',
          '이미지 다운로드 진행 상황과 컨테이너 로그는 관리 API를 통해 스트리밍됩니다. 머신 설정에서 레지스트리 미러와 인증 정보를 지정할 수 있습니다.',
        ],
      },
      86: {
        title: '컨테이너 실행에 필요한 커널 기능 확인',
        changes: [
          '커널에 키링과 블록 장치 입출력 제한 기능을 포함해 cgroup v2의 io.max를 사용할 수 있습니다.',
          '런타임에서 네임스페이스, cgroup 컨트롤러, seccomp와 필수 파일 시스템의 지원 여부를 검사할 수 있습니다.',
        ],
      },
      83: {
        title: 'CRI 로그 기록과 파일 자동 교체',
        changes: [
          '컨테이너의 표준 출력과 오류를 /var/log/pods에 CRI 형식으로 기록합니다. 로그 파일이 설정한 크기에 도달하면 새 파일에 기록을 이어갑니다.',
          '각 항목에 UTC 시각과 출력 스트림을 기록합니다. 한 줄이 16 KiB를 넘으면 여러 항목으로 나누고 마지막 조각을 구분합니다.',
        ],
      },
      79: {
        title: 'nokd 재시작 후 컨테이너 관리 복구',
        changes: [
          'nokd가 예기치 않게 종료돼도 컨테이너는 계속 실행됩니다. 다시 시작한 nokd가 기존 컨테이너를 찾아 관리를 재개합니다.',
          '컨테이너별 상태 파일을 저장하고 복구할 때 프로세스의 시작 시각을 대조합니다. 손상된 상태 파일은 따로 분리합니다.',
        ],
      },
      76: {
        title: '이미지 레이어 압축 해제와 OverlayFS 스냅샷',
        changes: [
          'gzip, zstd로 압축한 레이어와 압축하지 않은 tar 레이어를 풀어 OverlayFS로 컨테이너 루트 파일 시스템을 구성합니다.',
          '레이어 디렉터리 밖으로 나가는 경로를 차단하고 이전 레이어의 파일을 삭제하는 표시를 OverlayFS 형식으로 변환합니다.',
        ],
      },
      75: {
        title: '컨테이너 기본 권한과 seccomp 정책 적용',
        changes: [
          '런타임 기본 seccomp 정책을 추가하고 컨테이너에 부여하는 Linux capability를 제한했습니다.',
          'no_new_privs를 적용하고 /proc과 /sys의 일부 경로를 숨기거나 읽기 전용으로 마운트합니다.',
        ],
      },
      72: {
        title: '컨테이너별 CPU·메모리 제한과 통계',
        changes: [
          'cgroup v2로 컨테이너마다 메모리, CPU 사용량, 사용할 CPU 코어와 프로세스 수를 제한하고 사용 통계를 조회할 수 있습니다.',
          'OCI 설정의 linux.resources에서 메모리, CPU, 프로세스 수 제한을 읽습니다. 지원 범위를 벗어난 필드는 오류로 처리합니다.',
        ],
      },
      71: {
        title: '레지스트리 인증과 이미지 병렬 다운로드',
        changes: [
          '이미지 레지스트리에서 토큰 인증과 기본 인증을 지원합니다. 미러를 지정하고 일시적으로 실패한 요청을 재시도할 수 있습니다.',
          '여러 레이어를 동시에 내려받고 내용을 검증해 로컬 저장소에 넣습니다.',
        ],
      },
      67: {
        title: '플랫폼에 맞는 이미지 선택과 콘텐츠 저장',
        changes: [
          '이미지 참조, 매니페스트, 인덱스와 설정을 해석해 여러 플랫폼용 이미지에서 대상 환경에 맞는 항목을 선택합니다.',
          '로컬 콘텐츠 저장소는 다이제스트를 확인해 내려받은 데이터가 이미지에 명시된 내용과 일치하는지 검사합니다.',
        ],
      },
      65: {
        title: 'nokd 종료 시 보관량 로그 누락 수정',
        changes: [
          'nokd가 종료될 때 소켓 닫힘과 프로세스 회수 순서에 따라 보관량 로그가 누락되던 문제를 수정했습니다.',
          'nok-init이 두 경로 모두에서 보관 중인 파일 디스크립터와 종료 코드 수를 기록합니다.',
        ],
      },
      60: {
        title: 'nok-init에 종료 코드와 파일 디스크립터 보관',
        changes: [
          'nok-init이 자식 프로세스의 종료 코드를 보관하고 nokd를 대신해 파일 디스크립터를 유지할 수 있습니다.',
          'nokd에 보관소와 통신하는 클라이언트를 추가해 재시작 뒤 필요한 정보를 다시 가져올 수 있게 했습니다.',
        ],
      },
      58: {
        title: '내장 런타임에 컨테이너 수명 주기 관리 추가',
        changes: [
          '내장 런타임이 컨테이너 생성부터 시작, 정지, 삭제까지 처리합니다.',
          '컨테이너를 만들 때 설정과 ID를 검사합니다. 생성과 시작을 별도 작업으로 나눠 실행 전에 컨테이너를 준비할 수 있습니다.',
        ],
      },
      51: {
        title: 'VM에 설정 드라이브와 관리 포트 연결',
        changes: [
          'cargo xtask vm에 --config-drive 옵션을 추가해 설정 드라이브를 두 번째 디스크로 연결할 수 있습니다.',
          '--api-port로 지정한 로컬 포트를 게스트 관리 API에 연결합니다. 호스트에서는 127.0.0.1로만 접근할 수 있습니다.',
        ],
      },
      49: {
        title: '설정 드라이브에서 관리 API 인증서 적용',
        changes: [
          'nokd가 설정 드라이브의 pki 디렉터리에서 CA 인증서, 노드 인증서와 개인 키를 읽어 설치합니다.',
          '파일이 빠졌거나 인증서와 키가 일치하지 않으면 기존 인증서를 유지하고 오류를 기록합니다.',
        ],
      },
      44: {
        title: '부팅 단계별 소요 시간 조회',
        changes: [
          '커널이 시작된 시점을 기준으로 각 부팅 단계에 도달한 시간을 기록합니다.',
          '관리 API 또는 nokctl boot-timeline으로 기록을 조회해 어느 단계에서 시간이 많이 걸렸는지 확인할 수 있습니다.',
        ],
      },
      41: {
        title: 'UEFI 부팅용 GPT 디스크 이미지 구성',
        changes: [
          'QEMU에서 UEFI로 GPT 디스크 이미지를 부팅합니다. 운영체제 파일을 담은 EROFS 루트 파일 시스템은 읽기 전용으로 마운트합니다.',
          'EFI 시스템 파티션에 커널을 넣고 루트 파일 시스템을 별도 파티션에 배치했습니다. QEMU에서 펌웨어가 디스크의 커널을 직접 불러옵니다.',
        ],
      },
      39: {
        title: 'STATE 파티션 자동 확장과 /var 복구 동작',
        changes: [
          '쓰기 작업이 필요한 /var는 별도 STATE 파티션에 저장합니다. 가상 디스크를 키우면 다음 부팅 때 파티션이 자동으로 확장됩니다.',
          '서비스를 시작하기 전에 STATE를 준비합니다. 파티션이 없거나 준비에 실패하면 /var를 메모리에 마운트하고 원인을 기록합니다. 이때 쓴 데이터는 재부팅하면 사라집니다.',
        ],
      },
      37: {
        title: '설정 드라이브로 노드 초기 설정 적용',
        changes: [
          'nokd가 NOKCONFIG 라벨이 붙은 FAT 디스크에서 머신 설정을 읽습니다.',
          '디스크 이미지와 별도로 호스트 이름, 네트워크와 시간 서버 설정을 노드마다 지정할 수 있습니다.',
        ],
      },
      33: {
        title: 'LibreSSL 개인 키를 읽지 못할 때 오류 안내 개선',
        changes: [
          'LibreSSL이 앞자리 0을 생략해 일부 EC 개인 키가 31바이트로 저장될 때 발생하는 오류를 진단할 수 있도록 했습니다.',
          'nokd는 인증서와 키를 읽는 단계에서 TLS 설정을 확인하고, nokctl도 키를 읽지 못하면 원인을 안내합니다.',
        ],
      },
      31: {
        title: 'SNTP로 노드 시스템 시각 동기화',
        changes: [
          '네트워크가 연결되면 nokd가 시간 서버에 여러 번 질의해 유효한 응답으로 시스템 시계를 맞춥니다.',
          '시간 동기화에 실패해도 관리 API는 계속 작동합니다. 시계를 뒤로 조정할 때는 경고를 기록합니다.',
        ],
      },
      29: {
        title: 'DHCP 임대 갱신과 고정 IP 복원',
        changes: [
          '네트워크 인터페이스 한 개에 DHCP 또는 고정 IP를 설정하고 DNS 서버를 지정할 수 있습니다.',
          'DHCP 임대 갱신과 만료를 처리합니다. 고정 IP는 30초마다 설정을 다시 적용해 삭제된 주소를 복원합니다. 네트워크 설정에 실패하면 5초 뒤 재시도합니다.',
        ],
      },
      27: {
        title: 'nokctl에서 노드 상태 확인과 전원 제어',
        changes: [
          'nokctl에서 노드 버전과 로그를 조회하고 재부팅하거나 전원을 끌 수 있습니다.',
          '관리 API 연결에는 상호 TLS 인증을 사용하며, 다른 사용자도 개인 키를 읽을 수 있으면 실행을 중단합니다.',
        ],
      },
      25: {
        title: '노드 관리 API에 인증서 기반 권한 적용',
        changes: [
          '상호 TLS 인증을 적용한 관리 API로 노드 버전과 로그를 확인하고 재부팅하거나 전원을 끌 수 있습니다.',
          'reader는 버전과 로그를 조회할 수 있습니다. operator와 admin은 재부팅과 전원 차단도 요청할 수 있습니다. 전원 제어 요청은 거절되거나 실패해도 감사 로그에 남습니다.',
        ],
      },
      23: {
        title: '시스템 종료와 재부팅 시 서비스 정리',
        changes: [
          '종료 신호를 받은 nok-init이 서비스 자동 재시작을 중단하고 시작 순서의 역순으로 서비스를 정지합니다.',
          '각 서비스에 먼저 SIGTERM을 보내고 유예 시간이 지나도 종료되지 않으면 SIGKILL을 보냅니다.',
        ],
      },
      21: {
        title: '서비스 자동 재시작과 종료 프로세스 회수',
        changes: [
          'nok-init이 비정상 종료된 nokd를 다시 시작하고 종료된 자식 프로세스를 회수합니다.',
          '반복해서 실패하면 재시작 간격을 200ms에서 최대 30초까지 늘립니다. 60초 넘게 실행된 뒤에는 대기 시간을 초기화합니다.',
        ],
      },
      15: {
        title: '가상 머신용 커널 빌드 자동화',
        changes: [
          'cargo xtask kernel 명령으로 NokOS 커널을 빌드할 수 있습니다.',
          '공통 커널 설정과 x86_64 가상 머신용 설정을 분리해 대상 환경에 맞게 조합합니다.',
        ],
      },
      7: {
        title: '초기 파일 시스템 마운트와 부팅 로그 기록',
        changes: [
          '부팅 직후 nok-init이 초기 파일 시스템 9개를 마운트합니다. 개별 마운트가 실패하면 원인을 기록하고 다음 단계로 진행합니다.',
          '표준 입출력을 /dev/console에 연결하고 콘솔과 /dev/kmsg에 부팅 로그를 남깁니다.',
        ],
      },
    },
    install: {
      title: 'VM 실행과 워커 등록',
      build: { title: '디스크 이미지 빌드', description: 'v0.3 MVP 소스에서 x86_64 디스크 이미지와 UEFI 펌웨어를 빌드합니다.', link: '이미지 빌드 절차 (한국어)' },
      boot: { title: 'QEMU/KVM에서 실행', description: '원본 이미지를 보존하도록 qcow2 오버레이를 만들고 설정 드라이브와 함께 부팅합니다.', link: 'QEMU/KVM 실행 절차 (한국어)' },
      join: { title: '쿠버네티스 워커로 등록', description: '설정 드라이브에 클러스터 정보를 넣고 부팅한 뒤 kubectl get nodes로 등록 상태를 확인합니다.', link: '워커 합류 절차 (한국어)' },
      cluster: '가이드의 검증 환경은 Kubernetes v1.37.4와 kubeadm으로 구성한 Ubuntu 컨트롤 플레인입니다.',
      hardwareLink: '검증한 가상 머신 설정 보기',
      releaseStatus: '다운로드용 사전 빌드 이미지는 아직 공개되지 않았습니다.',
    },
    performance: {
      title: '워커 예비 측정',
      metric: '측정 항목',
      conditions: 'x86_64 QEMU/KVM, 워커 2 vCPU·2 GiB, Kubernetes v1.37.4. OS마다 워밍업을 제외한 10회 중앙값(p50)입니다.',
      definitions: '최초 Ready는 워커 VM 실행 직전부터 호스트가 Ready 상태를 처음 관측할 때까지의 시간입니다. 앱 Pod가 0개일 때도 시스템 Pod는 실행 중입니다.',
      limitation: '두 환경의 컨트롤 플레인 구성이 달랐고 네트워크 경로와 이미지 캐시 상태의 영향은 분리하지 않았습니다.',
      source: '원본 측정 결과와 방법 보기 (한국어)',
    },
    metrics: {
      workerReady: '워커 최초 Ready',
      idleWorkingSet: '노드 메모리 작업 집합 (앱 Pod 0개)',
      loadedWorkingSet: '노드 메모리 작업 집합 (앱 Pod 100개)',
    },
    hardwareSupport: {
      requirements: {
        title: '최소·권장 사양',
        columns: ['항목', '최소 사양', '권장 사양'],
        unpublished: '미공개',
        items: { processor: '프로세서', memory: '메모리', storage: '저장 공간', graphics: '그래픽' },
      },
      architectures: {
        title: '아키텍처별 실행 환경',
        columns: ['아키텍처', '실기기', '가상 머신 (VM)'],
        statuses: { unverified: '미확인', qemuWorkerVerified: 'QEMU/KVM 부팅·워커 합류 검증' },
      },
      vmExample: {
        title: '개발 VM 예시',
        columns: ['항목', '예시 설정'],
        items: { host: '호스트', hypervisor: '하이퍼바이저', firmware: '펌웨어', cpu: '가상 CPU', memory: '게스트 메모리', disk: '가상 디스크', network: '가상 네트워크', console: '콘솔' },
        guide: 'NokOS VM 실행 가이드',
      },
      devicesTitle: '장치별 검증 범위',
      columns: { device: '하드웨어', status: '지원 상태', scope: '검증 범위' },
      statuses: { unverified: '미확인', vmVerified: 'VM에서 검증' },
      devices: {
        processor: { label: '프로세서·메모리', scope: 'CPU 아키텍처와 최소 메모리 사양' },
        boot: { label: '펌웨어·부팅', scope: '부팅 방식과 펌웨어 설정' },
        storage: { label: '저장 장치', scope: '디스크 인식과 설치' },
        graphics: { label: '그래픽·디스플레이', scope: '화면 출력과 해상도' },
        network: { label: '네트워크', scope: '유선 연결과 Wi-Fi' },
        audio: { label: '오디오', scope: '소리 출력과 마이크 입력' },
        input: { label: '입력 장치', scope: '키보드, 마우스, 터치패드' },
      },
    },
  },
  en: {
    language: 'English',
    navigation: 'Main navigation',
    home: {
      status: 'v0.3 MVP validated',
      title: 'NokOS',
      emphasis: 'Kubernetes',
      closing: 'worker OS',
      description: 'An immutable operating system written in Rust, with a container runtime and CRI server built into nokd.',
      conformance: 'conformance tests',
      conformanceResult: 'passed',
      conformanceScope: 'two x86_64 KVM workers',
      explore: 'Explore',
      exploreHeading: 'Explore the project',
      installStatus: 'VM setup guide',
      notesStatus: 'Changes by PR',
      performanceStatus: 'Preliminary results',
      openPage: 'Open page',
    },
    pages: {
      home: {
        label: 'Home',
        heading: 'NokOS',
        description: 'An immutable Kubernetes worker OS written in Rust.',
      },
      install: {
        label: 'Install',
        heading: 'Install',
        description: 'Build an image from source, boot it on x86_64 QEMU/KVM, and join an existing Kubernetes cluster as a worker.',
      },
      hardware: {
        label: 'Hardware',
        heading: 'Hardware support',
        description: 'See the virtual machine configuration and devices tested for the v0.3 MVP.',
      },
      patchNotes: {
        label: 'Patch notes',
        heading: 'Patch notes',
        description: 'Explore the changes merged into NokOS by pull request.',
      },
      performance: {
        label: 'Performance',
        heading: 'Performance',
        description: 'See how NokOS and Talos workers compared on time to first Ready and node memory working set during MVP validation.',
      },
    },
    notes: {
      back: 'Back to patch notes',
      changesHeading: 'What changed',
      included: 'Included in',
      source: 'View on GitHub',
      196: {
        title: 'Fixes for HostPort, resource resizing and remote commands',
        changes: [
          'Fixed HostPort forwarding so traffic reaches the intended Pod. A replacement Pod can reuse the same port.',
          'After a resource resize, ContainerStatus now reports the limits applied to the cgroup and process.',
          'Exec now accepts the legacy channel.k8s.io binary WebSocket protocol for commands without standard input or a TTY.',
          'Two x86_64 KVM workers passed all 462 Kubernetes v1.37.4 conformance tests with zero failures or skips.',
        ],
      },
      193: {
        title: 'Pod statistics after Job cleanup',
        changes: [
          'Fixed CRI statistics collection so that cleaning up a completed Job no longer interrupts statistics for other Pods.',
          'KVM checks restarted nokd and kubelet in turn and verified the existing server Pod’s identity, readiness and service connectivity.',
        ],
      },
      172: {
        title: 'Validation for RunAsGroup requests',
        changes: [
          'Container creation now rejects a group override when neither a user ID nor a username is supplied.',
          'An explicit UID of zero is distinguished from an omitted user ID.',
        ],
      },
      167: {
        title: 'Runtime metrics through CRI',
        changes: [
          'A read-only collector exposes runtime metrics including CPU, memory, thread counts and page faults.',
          'Metric descriptors define names, types and label order for CRI clients.',
        ],
      },
      159: {
        title: 'Process cleanup after ExecSync',
        changes: [
          'For non-TTY ExecSync commands, the runtime now waits for and reaps the direct child process.',
          'This fixes delayed Pod cleanup when a killed command remained as a zombie process.',
        ],
      },
      188: {
        title: 'Command execution and port forwarding in shared PID Pods',
        changes: [
          'ExecSync now runs commands in the target namespace when containers share a Pod PID namespace.',
          'PortForward uses the Pod network namespace and rejects new connections after the Pod stops.',
        ],
      },
      163: {
        title: 'Recursive read-only mounts',
        changes: [
          'A recursive read-only mount also prevents writes to nested mounts under the selected path.',
          'The runtime rejects requests before container creation if the mount is writable or propagation is not private.',
        ],
      },
      161: {
        title: 'Supplemental group policies',
        changes: [
          'The default Merge policy combines image-defined group memberships with supplemental groups from the CRI request.',
          'Strict skips supplemental memberships inherited from the image.',
        ],
      },
      156: {
        title: 'First termination signal after container startup',
        changes: [
          'Fixed a startup race where PID 1 could miss the first SIGTERM before it was ready to handle signals.',
          'For PID namespaces created by CRI, the runtime checks readiness during the first 50 ms after startup.',
        ],
      },
      155: {
        title: 'Exec during AppArmor profile transitions',
        changes: [
          'Fixed Exec and ExecSync failures when a command arrived before the startup AppArmor profile transition finished.',
          'An initial unconfined label triggers retries for up to 250 ms. Recovered containers are checked against the saved policy immediately.',
        ],
      },
      152: {
        title: 'Init process management for shared PID namespaces',
        changes: [
          'The runtime now manages a PID 1 process for containers sharing a Pod PID namespace.',
          'An internal pod-init command handles startup, status checks, shutdown and removal.',
        ],
      },
      147: {
        title: 'Container shutdown after request cancellation',
        changes: [
          'Cancelling a StopContainer request with NRI disabled no longer cancels the forced shutdown step.',
          'As the grace period expires, the runtime shortens its polling interval to match the remaining time.',
        ],
      },
      146: {
        title: 'External NRI plugins',
        changes: [
          'Plugins declared in nri.plugins can receive Pod and container lifecycle events.',
          'nokd checks plugin names and versions, then synchronizes the current Pod and container state during initialization.',
        ],
      },
      143: {
        title: 'AppArmor profiles for CRI containers',
        changes: [
          'NokOS checks the AppArmor policy bundle supplied with the node image and applies approved profiles to containers.',
          'ExecSync and container recovery check the active label and policy bundle again.',
        ],
      },
      129: {
        title: 'Reopening container logs after rotation',
        changes: [
          'After rotating a log file, kubelet can call ReopenContainerLog to open its replacement.',
          'Standard output and error continue in the new file without restarting the container.',
        ],
      },
      127: {
        title: 'Live container resource updates',
        changes: [
          'Kubelet can call UpdateContainerResources to change limits on a running container through the built-in runtime.',
          'Request handling distinguishes a value of -1 for removing a limit from invalid negative values.',
        ],
      },
      125: {
        title: 'Listing Pod sandbox statistics',
        changes: [
          'ListPodSandboxStats returns statistics for matching Pod sandboxes in one request.',
          'When both an ID and labels are supplied, each returned sandbox must match all conditions.',
        ],
      },
      123: {
        title: 'CPU and memory statistics for a Pod',
        changes: [
          'PodSandboxStats reads CPU, memory, process counts and resource pressure directly from the Pod cgroup.',
          'Look up a sandbox by its full ID or a unique prefix.',
        ],
      },
      120: {
        title: 'Statistics for running containers',
        changes: [
          'ListContainerStats filters running containers by ID, sandbox and labels before collecting their statistics.',
          'Containers deleted during collection are skipped. Other collection errors are returned to the caller.',
        ],
      },
      118: {
        title: 'Per-container CPU and memory usage',
        changes: [
          'Kubelet can request CPU and memory usage for a single container through ContainerStats.',
          'The response pairs cgroup v2 measurements with a collection timestamp and container identity.',
        ],
      },
      114: {
        title: 'Remote commands and port forwarding',
        changes: [
          'ExecSync and Exec run commands in a container. Attach connects to the streams of a running process.',
          'nokd handles port forwarding streams so kubectl port-forward can reach a Pod port.',
        ],
      },
      112: {
        title: 'Kubernetes worker networking with Flannel',
        changes: [
          'When the configuration drive includes cluster settings, kubelet connects to the built-in CRI server and registers the node at boot. Flannel provides Pod networking.',
          'The Kubernetes v1.37.4 test cluster used Flannel v0.28.11 and kube-proxy in nftables mode.',
        ],
      },
      109: {
        title: 'Kubelet in the node image',
        changes: [
          'The node image includes a statically linked kubelet. When the machine configuration includes cluster settings, nokd generates the kubelet configuration files.',
          'nok-init supervises kubelet, which queries the local CRI socket for runtime version and status.',
        ],
      },
      110: {
        title: 'Managing containers through CRI',
        changes: [
          'Kubelet can ask the built-in CRI server to create, start, stop and remove containers.',
          'Containers join the Pod network and IPC namespaces. The runtime applies image user settings and mounts requested by kubelet.',
        ],
      },
      107: {
        title: 'Image management through CRI',
        changes: [
          'Kubelet can pull, list, inspect and remove images through CRI.',
          'Image cleanup checks the layers referenced by container snapshots and retains data still in use.',
        ],
      },
      104: {
        title: 'Pod sandboxes without a pause container',
        changes: [
          'The runtime manages Pod namespaces without a separate pause container. CRI clients can create, inspect, stop and remove sandboxes.',
          'Sandbox records are saved to disk and read back when nokd restarts.',
        ],
      },
      102: {
        title: 'Pod networking with CNI plugins',
        changes: [
          'Added a CNI 1.1 runner and the bridge, host-local and portmap plugins.',
          'The plugins connect a virtual network, allocate IP addresses locally and map host ports to Pod ports.',
        ],
      },
      98: {
        title: 'Mounts and writable paths for Kubernetes workers',
        changes: [
          'NokOS prepares writable paths and machine identity for kubelet on a read-only root filesystem.',
          'Mount helpers handle mount and umount requests from kubelet, including bind mounts and propagation settings.',
        ],
      },
      101: {
        title: 'Runtime information from the built-in CRI server',
        changes: [
          'nokd now serves Kubernetes CRI v1 requests.',
          'Clients can query Version, Status and RuntimeConfig for the runtime version, readiness and cgroup driver.',
        ],
      },
      84: {
        title: 'Debug container controls in nokctl',
        changes: [
          'Use nokctl to pull and run debug images, list containers, inspect logs, and stop or remove containers.',
          'The management API streams image pull progress and container logs. Machine settings now accept registry mirrors and credentials.',
        ],
      },
      86: {
        title: 'Kernel features for container workloads',
        changes: [
          'Kernel keyrings and block I/O throttling are enabled, including support for cgroup v2 io.max.',
          'The runtime can check namespace support, cgroup controllers, seccomp and required filesystems.',
        ],
      },
      83: {
        title: 'CRI logging and automatic rotation',
        changes: [
          'Standard output and errors are written to /var/log/pods in CRI format. Logs rotate when a file reaches the configured size.',
          'Each entry records a UTC timestamp and the output stream. Lines longer than 16 KiB are split into chunks with a marker identifying the final chunk.',
        ],
      },
      79: {
        title: 'Container recovery after a nokd restart',
        changes: [
          'Containers keep running if nokd exits unexpectedly. When nokd restarts, it finds the existing containers and resumes managing them.',
          'The runtime saves state for each container and checks process start times during recovery. It sets damaged state files aside.',
        ],
      },
      76: {
        title: 'Image extraction and OverlayFS snapshots',
        changes: [
          'The runtime extracts gzip, zstd and uncompressed tar layers and assembles the container root filesystem with OverlayFS.',
          'Extraction blocks paths outside the layer directory and translates deletion markers into OverlayFS whiteouts.',
        ],
      },
      75: {
        title: 'Default container privileges and seccomp policy',
        changes: [
          'The runtime provides a default seccomp policy and limits the Linux capabilities granted to containers.',
          'It sets no_new_privs and masks selected paths in /proc and /sys or mounts them read-only.',
        ],
      },
      72: {
        title: 'Per-container CPU and memory limits and statistics',
        changes: [
          'Set per-container limits on memory, CPU usage, available CPU cores and process count with cgroup v2, and inspect usage statistics.',
          'The runtime reads memory, CPU and process limits from the OCI linux.resources settings. Unsupported fields produce an error.',
        ],
      },
      71: {
        title: 'Registry authentication and parallel downloads',
        changes: [
          'The registry client supports token and basic authentication, mirrors and retries for transient failures.',
          'It downloads multiple layers in parallel and verifies the content before storing it locally.',
        ],
      },
      67: {
        title: 'Platform selection and image storage',
        changes: [
          'The image service reads references, manifests, indexes and configuration to select the matching platform from a multi-platform image.',
          'The local content store checks digests to verify that the data matches the image description.',
        ],
      },
      65: {
        title: 'Missing storage counts on nokd exit',
        changes: [
          'Fixed a missing log entry that depended on whether socket closure or process reaping happened first during nokd shutdown.',
          'nok-init now reports the counts of saved file descriptors and exit codes on both paths.',
        ],
      },
      60: {
        title: 'Exit codes and file descriptors retained by nok-init',
        changes: [
          'nok-init can retain child exit codes and hold file descriptors on behalf of nokd.',
          'A client in nokd communicates with this store to retrieve retained information after a restart.',
        ],
      },
      58: {
        title: 'Container lifecycle support in the built-in runtime',
        changes: [
          'The built-in runtime handles container creation, startup, shutdown and removal.',
          'The runtime checks the configuration and container ID at creation. Separate create and start operations let callers prepare a container before running it.',
        ],
      },
      51: {
        title: 'Configuration drives and management ports for VMs',
        changes: [
          'The --config-drive option for cargo xtask vm attaches a configuration drive as a second disk.',
          'The --api-port option forwards a local port to the guest management API. The host listener binds to 127.0.0.1.',
        ],
      },
      49: {
        title: 'Management API certificates from the configuration drive',
        changes: [
          'nokd loads the CA certificate, node certificate and private key from the configuration drive’s pki directory.',
          'If a file is missing or the key does not match the certificate, nokd keeps the existing credentials and logs the error.',
        ],
      },
      44: {
        title: 'Boot timeline in nokctl',
        changes: [
          'The node records when each boot milestone is reached relative to kernel startup.',
          'Use the management API or nokctl boot-timeline to inspect the timestamps and identify delays between stages.',
        ],
      },
      41: {
        title: 'Bootable GPT disk images for UEFI',
        changes: [
          'QEMU boots the GPT disk image through UEFI. The EROFS root filesystem containing the OS is mounted read-only.',
          'The kernel lives on the EFI system partition, separate from the root filesystem. QEMU firmware loads the kernel directly from disk.',
        ],
      },
      39: {
        title: 'Automatic STATE expansion and fallback for /var',
        changes: [
          'A separate STATE partition stores writable data under /var. After a virtual disk resize, the partition grows automatically on the next boot.',
          'STATE is prepared before services start. If the partition is missing or setup fails, the system logs the reason and mounts /var in memory. Writes in this mode last until reboot.',
        ],
      },
      37: {
        title: 'Node configuration from a configuration drive',
        changes: [
          'nokd reads the machine configuration from a FAT disk labeled NOKCONFIG.',
          'Each node can have its own hostname, network settings and time servers while using the same disk image.',
        ],
      },
      33: {
        title: 'Clearer errors for LibreSSL private keys',
        changes: [
          'Improved diagnostics for EC private keys stored in 31 bytes when LibreSSL omits a leading zero.',
          'nokd validates TLS settings when loading the certificate and key. nokctl also explains private key loading failures.',
        ],
      },
      31: {
        title: 'Node clock synchronization over SNTP',
        changes: [
          'Once networking is available, nokd queries time servers multiple times and uses valid replies to set the system clock.',
          'The management API stays available if synchronization fails. Moving the clock backwards generates a warning.',
        ],
      },
      29: {
        title: 'DHCP lease renewal and static IP recovery',
        changes: [
          'Configure one network interface with DHCP or a static IP address and specify DNS servers.',
          'The network service handles DHCP renewal and expiry. It reapplies static settings every 30 seconds to restore missing addresses and retries failed configuration after five seconds.',
        ],
      },
      27: {
        title: 'Node inspection and power controls in nokctl',
        changes: [
          'nokctl can display the node version and logs, reboot the node or power it off.',
          'The CLI connects to the management API over mutual TLS and refuses to run if other users can read the private key.',
        ],
      },
      25: {
        title: 'Certificate-based access to the node management API',
        changes: [
          'The management API uses mutual TLS. Use it to check the node version, read logs, reboot or power off the node.',
          'Readers can inspect versions and logs. Operators and administrators can also request a reboot or shutdown. The audit log records power requests even when denied or unsuccessful.',
        ],
      },
      23: {
        title: 'Service shutdown during reboot and power-off',
        changes: [
          'On shutdown, nok-init disables automatic restarts and stops services in reverse startup order.',
          'Each service receives SIGTERM first. Services still running after the grace period receive SIGKILL.',
        ],
      },
      21: {
        title: 'Automatic service restarts and process reaping',
        changes: [
          'nok-init restarts nokd after an unexpected exit and reaps terminated child processes.',
          'Repeated failures increase the restart delay from 200 ms to a maximum of 30 seconds. Running for over 60 seconds resets the delay.',
        ],
      },
      15: {
        title: 'Automated kernel builds for virtual machines',
        changes: [
          'The cargo xtask kernel command builds the NokOS kernel.',
          'Shared kernel settings and the x86_64 virtual machine profile are maintained separately and combined for the target environment.',
        ],
      },
      7: {
        title: 'Early filesystem mounts and boot logging',
        changes: [
          'At startup, nok-init mounts nine filesystems. If a mount fails, it logs the error and continues with the remaining steps.',
          'Standard streams connect to /dev/console, and boot messages go to both the console and /dev/kmsg.',
        ],
      },
    },
    install: {
      title: 'Boot a VM and register a worker',
      build: { title: 'Build the disk image', description: 'Build the x86_64 disk image and UEFI firmware from the v0.3 MVP source.', link: 'Image build instructions (Korean)' },
      boot: { title: 'Boot on QEMU/KVM', description: 'Create a qcow2 overlay to preserve the base image, then boot with the configuration drive attached.', link: 'QEMU/KVM boot instructions (Korean)' },
      join: { title: 'Register as a Kubernetes worker', description: 'Add the cluster settings to the configuration drive and boot. Run kubectl get nodes to check registration.', link: 'Worker join instructions (Korean)' },
      cluster: 'The guide uses Kubernetes v1.37.4 with an Ubuntu control plane set up using kubeadm.',
      hardwareLink: 'See the tested VM configuration',
      releaseStatus: 'Prebuilt image downloads are still pending.',
    },
    performance: {
      title: 'Preliminary worker measurements',
      metric: 'Metric',
      conditions: 'x86_64 QEMU/KVM with a 2 vCPU, 2 GiB worker and Kubernetes v1.37.4. Values are medians (p50) from 10 runs per OS, excluding warm-up.',
      definitions: 'Time to first Ready runs from just before VM launch until the host first observes the worker as Ready. System Pods are present with zero application Pods.',
      limitation: 'The control plane configurations differed. Network paths and image caches may also have influenced the results.',
      source: 'See the original results and methodology (Korean)',
    },
    metrics: {
      workerReady: 'Time to first worker Ready',
      idleWorkingSet: 'Node memory working set (0 app Pods)',
      loadedWorkingSet: 'Node memory working set (100 app Pods)',
    },
    hardwareSupport: {
      requirements: {
        title: 'Minimum and recommended specs',
        columns: ['Component', 'Minimum', 'Recommended'],
        unpublished: 'Unpublished',
        items: { processor: 'CPU', memory: 'Memory', storage: 'Storage space', graphics: 'Graphics' },
      },
      architectures: {
        title: 'Environments by architecture',
        columns: ['Architecture', 'Bare metal', 'Virtual machine (VM)'],
        statuses: { unverified: 'Unverified', qemuWorkerVerified: 'Boot and worker join verified on QEMU/KVM' },
      },
      vmExample: {
        title: 'Example development VM',
        columns: ['Component', 'Example setting'],
        items: { host: 'Host', hypervisor: 'Hypervisor', firmware: 'Firmware', cpu: 'Virtual CPU', memory: 'Guest memory', disk: 'Virtual disk', network: 'Virtual network', console: 'Console' },
        guide: 'NokOS VM guide (Korean)',
      },
      devicesTitle: 'Device test scope',
      columns: { device: 'Hardware', status: 'Status', scope: 'Test scope' },
      statuses: { unverified: 'Unverified', vmVerified: 'Verified in VM' },
      devices: {
        processor: { label: 'CPU and memory', scope: 'CPU architecture and minimum memory requirements' },
        boot: { label: 'Firmware and boot', scope: 'Boot modes and firmware settings' },
        storage: { label: 'Storage', scope: 'Drive detection and installation' },
        graphics: { label: 'Graphics and display', scope: 'Display output and resolutions' },
        network: { label: 'Networking', scope: 'Wired networking and Wi-Fi' },
        audio: { label: 'Audio', scope: 'Sound output and microphone input' },
        input: { label: 'Input devices', scope: 'Keyboard, mouse, and touchpad' },
      },
    },
  },
} as const;

type NoteContext = {
  intro: string;
  heading: string;
  detail: string;
};

type NoteNumber = keyof typeof siteContent.ko.notes & number;

// Keep the extended article text out of the shared navigation data.
export const noteContext = {
  ko: {
    196: {
      intro: '워커가 Ready로 표시된 뒤에도 포트 연결, 리소스 조정, 원격 명령 실행이 실제 클러스터에서 정상적으로 동작하는지 확인해야 합니다. Kubernetes 적합성 시험에서 이 세 경로의 오류를 찾아 수정했습니다.',
      heading: '워커 수에 따른 결과 차이',
      detail: '워커 한 대에서는 462건 중 460건을 통과했습니다. 남은 두 항목은 최소 두 노드가 필요했습니다. 워커를 두 대로 늘리고 컨트롤 플레인과 각 워커에 메모리 2 GiB씩을 배정한 뒤 같은 시험 목록을 다시 실행했습니다.',
    },
    193: {
      intro: '짧은 Job이 끝나면 해당 Pod의 리소스 사용량을 기록하던 cgroup이 먼저 사라질 수 있습니다. 이때 전체 통계 조회가 실패하면 같은 노드에서 정상 실행 중인 서비스의 사용량까지 확인하기 어려웠습니다.',
      heading: '통계가 사라졌을 때의 처리',
      detail: '디렉터리가 실제로 사라졌는지 확인한 후 샌드박스 상태를 다시 읽습니다. NotReady인 경우에만 그 Pod의 측정값을 비우고 식별 정보는 남깁니다. Ready 상태의 누락이나 기존 파일을 읽지 못하는 오류는 호출자에게 전달합니다.',
    },
    172: {
      intro: '컨테이너 이미지에 USER가 설정돼 있어도 실행 요청에서 그룹만 바꾸려면 그 그룹을 적용할 사용자가 명확해야 합니다. 이 변경으로 이미지의 기본 사용자와 요청자가 명시한 사용자를 구분합니다.',
      heading: '허용되는 요청 예시',
      detail: '숫자 UID가 0인 경우에도 사용자를 명시한 것으로 처리합니다. 사용자 이름과 그룹을 함께 지정해도 됩니다. 그룹 지정 자체를 생략하면 기존 방식대로 이미지의 USER 설정을 해석합니다.',
    },
    167: {
      intro: '모니터링 도구가 지표를 읽는 동안에도 컨테이너가 종료되거나 네트워크 환경이 교체될 수 있습니다. 수집한 값이 어느 작업에 속하는지 확인할 수 있도록 프로세스와 네임스페이스의 식별 정보를 함께 검사합니다.',
      heading: '누락된 값과 실제 0의 구분',
      detail: '수집 중 대상이 사라지면 이전 표본을 재사용하지 않습니다. 읽을 수 없는 값은 0으로 채우지 않으며 호스트 네트워크 전체의 트래픽을 개별 Pod의 사용량으로 계산하지 않습니다.',
    },
    159: {
      intro: '터미널을 연결하지 않고 실행한 명령이 강제 종료되면 명령 자체는 끝났어도 종료 상태를 읽어 갈 부모가 필요합니다. 이전에는 이 과정이 빠져 컨테이너의 초기 프로세스가 종료를 기다리는 일이 있었습니다.',
      heading: '명령을 시작하는 순서',
      detail: '이제 nokd가 종료 결과를 받을 준비를 먼저 마친 뒤 보조 프로세스에 실행을 허용합니다. 실행 직후 명령이 끝나더라도 직접 자식의 종료를 감독할 경로가 이미 준비돼 있습니다.',
    },
    188: {
      intro: '여러 컨테이너가 같은 Pod의 프로세스 목록을 공유해도 명령 실행과 포트 전달에는 각각 맞는 실행 환경이 필요합니다. 이번 변경은 공유 PID 환경에서 두 요청이 올바른 대상에 도달하는지 다룹니다.',
      heading: '연결이 끝나는 시점',
      detail: '공유 PID 환경에서 명령이 보는 네임스페이스와 호스트에서 Pod로 전달한 트래픽의 왕복을 확인했습니다. Pod를 정지한 뒤에는 기존 토큰으로 다시 접속하는 경우와 새 연결을 여는 경우를 각각 검사했습니다.',
    },
    163: {
      intro: '예를 들어 컨테이너에 공유하는 디렉터리 안에 별도 디스크가 마운트돼 있으면 상위 경로의 읽기 전용 설정만으로는 하위 디스크의 쓰기까지 막기 어렵습니다. 재귀 옵션은 이 경계까지 적용합니다.',
      heading: '호스트와 분리해 적용하는 방법',
      detail: '런타임이 마운트 트리를 복제한 다음 복제본을 private으로 설정하고 읽기 전용으로 바꿉니다. 컨테이너 경로에 연결한 후 하위 트리의 속성을 다시 확인합니다. 일반 읽기 전용 마운트에는 기존 방식을 사용합니다.',
    },
    161: {
      intro: '이미지 안의 그룹 정보에 따라 같은 Pod 설정으로 실행해도 접근할 수 있는 파일이 달라질 수 있습니다. 보조 그룹 정책을 사용하면 이미지의 그룹 소속을 실제 실행 권한에 포함할지 선택할 수 있습니다.',
      heading: '실행과 상태 조회의 일관성',
      detail: '중복을 제거한 그룹 목록을 컨테이너 기록에 저장합니다. 첫 실행과 이후 ExecSync 명령, ContainerStatus 응답이 같은 목록을 사용합니다. 기존 컨테이너의 저장 기록은 생성 당시의 설정을 유지합니다.',
    },
    156: {
      intro: '컨테이너를 시작하자마자 정지하면 프로그램이 종료 신호 처리기를 설치하는 시점과 첫 SIGTERM이 겹칠 수 있습니다. 신호 전송 자체는 성공해도 프로그램이 정상 종료 절차를 시작하지 못하는 경우가 있었습니다.',
      heading: '대기 시간이 늘어나는 범위',
      detail: '준비 여부는 2ms 간격으로 관찰합니다. 기준 시각은 데몬이 시작 성공을 기록한 순간입니다. 같은 컨테이너에 정지 요청이 반복돼도 매번 50ms를 새로 기다리지 않습니다.',
    },
    155: {
      intro: '컨테이너가 Running으로 바뀐 직후에는 실제 프로그램이 실행되며 AppArmor 라벨을 적용하는 중일 수 있습니다. 이 짧은 구간에 들어온 원격 명령은 프로필 검사를 통과하지 못했습니다.',
      heading: '재확인 중 검사하는 항목',
      detail: '10ms 간격으로 다시 확인할 때 같은 프로세스를 보고 있는지 PID와 시작 시각으로 대조합니다. 예상한 정책 묶음과 강제 적용 모드도 확인합니다. 대기 중에는 다른 요청이 사용할 수 있도록 공용 잠금을 풉니다.',
    },
    152: {
      intro: 'Pod 안의 프로세스가 같은 PID 공간을 쓰려면 그 공간에서 처음 시작하는 프로세스가 필요합니다. 이번 변경으로 런타임이 해당 역할을 맡는 프로세스를 별도로 관리할 수 있게 됐습니다.',
      heading: '샌드박스와 초기 프로세스의 관계',
      detail: '초기 프로세스는 샌드박스의 실행 세대와 연결됩니다. 같은 Pod를 다시 만들었을 때 이전 실행과 현재 실행을 구별할 수 있도록 시작·조회·종료 요청에 세대 정보를 사용합니다.',
    },
    147: {
      intro: '클라이언트가 컨테이너 정지를 요청한 뒤 응답을 기다리다 연결을 끊을 수 있습니다. 이전에는 이때 실행 중인 종료 작업도 함께 취소돼 유예 시간이 지나도 프로세스가 남을 수 있었습니다.',
      heading: '유예 시간과 요청 수명',
      detail: '데몬이 종료 작업을 맡아 클라이언트 연결과 별도로 진행합니다. 예를 들어 유예 시간이 30ms 남았다면 다음 확인까지 기존의 100ms를 모두 기다리지 않습니다. 강제 종료는 유예 시간이 지난 뒤에만 진행합니다.',
    },
    146: {
      intro: '노드에 외부 리소스 관리 플러그인이 연결되면 이미 실행 중인 작업과 그 뒤에 생성되는 작업을 모두 파악해야 합니다. NRI 연동은 등록부터 상태 동기화, 변경 알림까지 이 흐름을 처리합니다.',
      heading: '플러그인이 연결되는 동안의 변경',
      detail: '플러그인이 등록과 설정을 마치면 기존 객체 상태를 받습니다. 동기화 도중 새로 만들어진 객체는 플러그인이 활성화된 뒤 이벤트로 전달합니다. 플러그인을 선언한 노드에서만 연결용 소켓을 엽니다.',
    },
    143: {
      intro: '컨테이너를 만들 때 요청한 AppArmor 정책이 실제 실행 단계에도 적용되는지 확인할 수 있도록 정책 로딩과 프로필 전환을 연결했습니다. 정책은 신뢰하는 노드 이미지에 포함한 묶음에서 가져옵니다.',
      heading: '정책을 적용하기 전 확인하는 값',
      detail: '이미지의 정책 묶음이 현재 커널 릴리스와 정책 ABI에 맞는지 확인하고 SHA-256 값을 대조합니다. 운영 중 커널에 이미 설치된 정책을 덮어쓰거나 삭제하지 않습니다.',
    },
    129: {
      intro: '로그 파일의 이름을 바꿔도 실행 중인 프로세스가 열어 둔 파일은 그대로입니다. 교체 뒤에도 예전 파일에 새 로그가 쌓이지 않도록 kubelet의 재열기 요청을 런타임의 로그 기록 경로에 연결했습니다.',
      heading: '로그 교체를 담당하는 주체',
      detail: 'kubelet이 관리하는 CRI 로그는 kubelet이 교체 시점을 결정합니다. nokd는 기존 출력 스트림을 유지하면서 기록할 파일을 다시 엽니다. 디버그 컨테이너에는 런타임의 크기 기준 교체 방식을 사용합니다.',
    },
    127: {
      intro: '실행 중인 컨테이너의 CPU 할당량만 조정하는 경우에는 기존 주기와 다른 리소스 설정이 유지돼야 합니다. 새 컨테이너를 만들 때 쓰는 기본값을 그대로 적용하면 요청하지 않은 값까지 바뀔 수 있었습니다.',
      heading: '부분 변경 예시',
      detail: 'CPU 할당량과 주기 중 하나만 전달하면 나머지 값은 현재 설정에서 읽습니다. 컨테이너 생성 시 설정한 메모리 부족 처리 방식도 갱신 과정에서 기본값으로 덮어쓰지 않습니다.',
    },
    125: {
      intro: '노드에 Pod가 많으면 샌드박스마다 통계를 따로 요청해야 했습니다. 이제 모니터링 클라이언트가 한 번의 요청으로 필요한 범위를 지정할 수 있습니다.',
      heading: '필터에 일치하는 Pod가 없는 경우',
      detail: '필터를 생략하면 Ready와 NotReady 상태를 모두 조회합니다. 예를 들어 앱과 환경 라벨을 함께 지정하면 두 라벨이 모두 일치해야 합니다. 일치하는 항목이 없으면 빈 목록을 정상 응답으로 돌려줍니다.',
    },
    123: {
      intro: '한 Pod 안의 여러 컨테이너가 자원을 함께 사용할 때는 각 컨테이너의 측정값을 더한 결과와 Pod 전체에서 관측한 수치가 다를 수 있습니다. 이 차이를 반영해 Pod 자체의 계측값을 제공합니다.',
      heading: '메모리 수치를 읽는 방법',
      detail: '작업 집합은 현재 메모리 사용량에서 비활성 파일 캐시를 뺀 값이며 최솟값은 0입니다. 사용 가능한 메모리는 Pod에 유한한 메모리 제한이 있는 경우에만 계산합니다.',
    },
    120: {
      intro: '여러 Pod가 같은 이미지를 사용해도 실제 자원 사용량은 컨테이너마다 다릅니다. 목록 요청에서는 실행 중인 컨테이너를 먼저 선별한 뒤 각 항목의 측정값을 가져옵니다.',
      heading: '조회 결과가 달라지는 상황',
      detail: '예를 들어 한 Pod에서 실행 중인 특정 앱만 보려면 샌드박스 ID와 앱 라벨을 함께 지정합니다. 이미 종료된 컨테이너는 결과에서 빠지므로 전체 컨테이너 목록보다 항목이 적을 수 있습니다.',
    },
    118: {
      intro: '컨테이너 하나의 자원 사용량을 확인할 때 노드 전체의 통계를 수집할 필요가 없어졌습니다. kubelet은 해당 컨테이너의 ID를 지정해 필요한 시점에 표본을 요청할 수 있습니다.',
      heading: '측정 시각과 오류 처리',
      detail: '통계 파일을 읽은 뒤의 시각을 응답에 기록합니다. ID를 비워 두거나 이미 삭제된 컨테이너를 조회하면 오류를 돌려주므로, 조회 실패와 사용량이 0인 표본을 구분할 수 있습니다.',
    },
    114: {
      intro: '실행 중인 애플리케이션을 진단할 때는 새 명령을 실행하거나 기존 프로세스의 출력에 연결하거나 네트워크로 응답을 확인할 수 있습니다. 각 작업에 맞는 CRI 요청을 nokd가 처리합니다.',
      heading: '어떤 연결을 사용할지 고르기',
      detail: '명령 하나의 종료 결과를 기다릴 때는 ExecSync를 사용합니다. 새 명령과 입출력을 주고받을 때는 Exec을, 이미 실행 중인 프로세스에 연결할 때는 Attach를 사용합니다. 포트 전달은 별도 명령을 실행하지 않고 애플리케이션에 연결합니다.',
    },
    112: {
      intro: '워커가 클러스터에 등록된 다음에는 해당 노드에 배치한 Pod가 네트워크에 연결돼야 합니다. 워커 이미지와 시험 클러스터의 네트워크 구성을 함께 맞춰 이 경로를 확인했습니다.',
      heading: '읽기 전용 루트에서의 시작 과정',
      detail: 'kube-proxy는 호스트의 /lib/modules 경로를 마운트합니다. 경로가 없으면 시작 과정에서 읽기 전용 루트에 디렉터리를 만들 수 없었습니다. 이미지 조립 단계에서 빈 경로를 준비해 이 문제를 해결했습니다.',
    },
    109: {
      intro: '워커에 별도로 kubelet을 복사하지 않고도 노드 이미지와 설정 드라이브로 클러스터 연결을 준비할 수 있습니다. 클러스터 설정이 없는 노드는 kubelet을 시작하지 않습니다.',
      heading: '노드 이름과 등록 정보',
      detail: '클러스터 설정을 사용할 때는 호스트 이름이 필요합니다. 노드별 이름과 함께 DNS, 도메인, 라벨과 테인트를 설정할 수 있고 kubelet이 거부할 라벨 이름은 설정 단계에서 걸러냅니다.',
    },
    110: {
      intro: 'kubelet이 요청한 컨테이너는 이미 준비된 Pod 환경에서 실행돼야 합니다. CRI 서버가 Pod에서 공유할 자원과 컨테이너별 실행 조건을 나눠 런타임에 전달합니다.',
      heading: '실행 사용자와 파일 경로 결정',
      detail: '사용자 이름을 지정하면 이미지 안의 /etc/passwd와 /etc/group을 읽어 사용자와 보조 그룹을 확인합니다. kubelet이 요청한 장치와 마운트, 이름 해석에 필요한 resolv.conf와 hostname 파일도 준비합니다.',
    },
    107: {
      intro: '컨테이너를 시작하기 전에 kubelet은 필요한 이미지가 노드에 있는지 확인하고 없으면 가져옵니다. 이 과정에서 이미지 조회부터 레이어 준비까지 내장 이미지 서비스가 처리합니다.',
      heading: '이미지를 지울 때 남겨야 하는 데이터',
      detail: '서로 다른 이미지가 같은 레이어를 공유할 수 있습니다. 스냅샷을 마운트하기 전에 사용 중인 하위 레이어 목록을 저장해, 한 이미지를 지워도 기존 컨테이너에 필요한 레이어를 찾을 수 있습니다.',
    },
    104: {
      intro: 'Pod 안에서 여러 컨테이너가 같은 네트워크와 호스트 이름을 사용하려면 그 환경을 개별 컨테이너보다 오래 유지해야 합니다. NokOS는 네임스페이스를 샌드박스에 연결해 관리합니다.',
      heading: '같은 Pod를 다시 요청할 때',
      detail: '샌드박스 생성 요청에 포함된 Pod와 실행 시도를 대조해 중복 생성을 거부합니다. 상태 조회에는 전체 ID나 식별 가능한 앞부분을 사용할 수 있으며 데몬이 재시작되면 저장한 기록을 다시 불러옵니다.',
    },
    102: {
      intro: 'Pod에 네트워크를 연결할 때 여러 플러그인이 순서대로 실행될 수 있습니다. CNI 실행기가 설정을 읽고 각 플러그인이 담당할 연결, 주소 할당과 포트 전달을 조율합니다.',
      heading: '네트워크 설정 파일 선택',
      detail: '단일 conf 파일과 여러 플러그인을 묶은 conflist를 모두 읽습니다. 설정 파일이 여러 개면 이름순으로 첫 번째 유효한 파일을 선택합니다. 여러 CNI 버전을 제시하면 지원 범위 안에서 가장 높은 버전을 사용합니다.',
    },
    98: {
      intro: 'kubelet과 CNI 플러그인은 실행 중에 설정과 상태 파일을 써야 합니다. 읽기 전용 시스템 이미지를 그대로 사용하면서 필요한 디렉터리에만 쓰기 경로를 연결합니다.',
      heading: '쓰기 경로가 준비되는 순서',
      detail: 'nok-init이 /var를 준비한 뒤 그 아래의 디렉터리를 /etc/cni/net.d, /opt/cni/bin, /etc/kubernetes에 연결합니다. 따라서 각 도구는 익숙한 경로를 사용하면서 변경 사항은 /var 아래에 기록합니다.',
    },
    101: {
      intro: 'kubelet은 컨테이너를 맡길 런타임이 어떤 API를 지원하고 준비돼 있는지 먼저 확인합니다. NokOS는 이 초기 질의를 처리할 로컬 통신 경로를 nokd에 추가했습니다.',
      heading: '런타임 연결 확인',
      detail: '관리 API와 함께 별도 CRI 소켓을 열고 권한을 0600으로 설정한 뒤 공개합니다. RuntimeConfig 응답에는 cgroupfs 드라이버가 표시돼 kubelet이 노드의 자원 관리 방식을 확인할 수 있습니다.',
    },
    84: {
      intro: '원격 노드에서 디버그용 프로그램을 잠깐 실행하고 결과를 확인할 때 사용할 명령을 추가했습니다. 이미지 준비부터 컨테이너 정리까지 같은 관리 API 연결로 진행할 수 있습니다.',
      heading: '조회 권한과 실행 권한',
      detail: 'reader 권한으로 ps와 logs를 사용해 컨테이너 목록과 출력을 확인할 수 있습니다. 이미지를 가져오는 pull과 컨테이너 상태를 변경하는 run, stop, rm에는 admin 권한이 필요합니다.',
    },
    86: {
      intro: '컨테이너에 리소스 한도를 지정해도 노드 커널에 해당 기능이 없으면 설정을 적용할 수 없습니다. 커널 빌드에 필요한 옵션을 추가하고 실행 중인 커널이 노출하는 기능을 확인할 수 있게 했습니다.',
      heading: '입출력 제한을 확인하는 예',
      detail: '블록 장치 입출력 제한에는 cgroup의 io 컨트롤러와 io.max가 필요합니다. 런타임 검사는 컨트롤러 목록과 실제 제어 파일을 함께 살피며 CPU 한도와 메모리 부족 처리에 필요한 파일도 확인합니다.',
    },
    83: {
      intro: '프로그램이 한 번에 긴 메시지를 출력하거나 로그 파일이 교체되더라도 관리 도구가 시간과 출력 순서를 따라갈 수 있도록 기록 형식을 통일했습니다. 각 항목에서 일반 출력과 오류 출력을 구별할 수 있습니다.',
      heading: '교체된 파일까지 최근 로그 읽기',
      detail: '최근 몇 줄을 요청했는데 현재 파일에 줄이 부족하면 교체된 파일까지 거슬러 읽습니다. 이후 새 출력을 따라 읽을 수 있어 파일이 바뀌는 시점 전후의 메시지를 함께 확인할 수 있습니다.',
    },
    79: {
      intro: '관리 데몬이 다시 시작될 때 컨테이너의 애플리케이션은 이미 요청을 처리하고 있을 수 있습니다. 런타임은 이 프로세스를 새로 실행하지 않고 기존 상태와 대조한 후 다시 감독합니다.',
      heading: '프로세스 ID가 재사용된 경우',
      detail: '숫자 PID가 같아도 이전 프로세스가 종료된 뒤 새 프로세스가 그 번호를 받을 수 있습니다. 복구 경로는 프로세스 핸들과 시작 시각을 확인해 저장한 기록이 가리키는 실행 인스턴스를 식별합니다.',
    },
    76: {
      intro: '컨테이너 이미지는 여러 레이어의 변경 사항을 차례로 쌓아 파일 시스템을 만듭니다. 위쪽 레이어에서 지운 파일이 아래쪽에 남아 있어도 최종 컨테이너에서는 보이지 않아야 합니다.',
      heading: '레이어 사이에서 삭제가 적용되는 예',
      detail: '기본 이미지에 있는 설정 파일을 다음 레이어에서 삭제하면 아카이브에는 삭제 표시가 남습니다. 압축 해제 단계에서 이 표시를 변환하므로 기존 레이어를 수정하지 않고도 합쳐진 경로에서 파일을 숨길 수 있습니다.',
    },
    75: {
      intro: '컨테이너 안에서 실행하는 프로그램이 사용할 수 있는 시스템 호출과 파일 경로를 시작 단계에서 제한합니다. 프로세스 권한과 파일 시스템 노출 범위는 서로 다른 설정으로 적용됩니다.',
      heading: '숨김 경로와 읽기 전용 경로',
      detail: '숨김 대상으로 지정한 디렉터리는 빈 읽기 전용 디렉터리로 보이고, 파일은 /dev/null로 가립니다. 읽기 전용 경로는 내용을 조회할 수 있도록 유지하되 마운트 속성을 바꿔 쓰기를 제한합니다.',
    },
    72: {
      intro: '한 컨테이너가 노드의 CPU 시간이나 메모리를 모두 사용하는 상황을 줄이기 위해 작업별로 자원 경계를 설정합니다. 런타임은 애플리케이션을 띄우기 전에 해당 cgroup에 제한을 기록합니다.',
      heading: '메모리 한도에 도달했을 때',
      detail: 'memory.oom.group을 설정해 메모리 부족으로 종료할 때 컨테이너 안의 프로세스를 한 그룹으로 취급합니다. 강제 종료가 관측되면 memory.events를 읽어 메모리 부족과 관련된 종료였는지 확인합니다.',
    },
    71: {
      intro: '레지스트리에 저장된 이미지를 노드로 가져오는 과정에 인증과 미러 선택을 추가했습니다. 이미지가 여러 레이어로 나뉜 경우에는 한 레이어가 끝날 때까지 다음 다운로드를 기다릴 필요가 없습니다.',
      heading: '레지스트리 응답을 처리하는 방법',
      detail: '인증이 필요한 응답에서는 서버가 제시한 인증 정보를 읽어 토큰을 요청합니다. 재시도 가능한 응답에 Retry-After가 포함되면 재시도 시점을 판단하는 데 사용합니다. 연결과 응답 크기에도 한도를 둡니다.',
    },
    67: {
      intro: '같은 이미지 태그가 여러 운영체제와 프로세서용 이미지를 가리킬 수 있습니다. 이미지 인덱스와 개별 매니페스트를 구분해 노드에서 사용할 파일을 결정하는 기능을 추가했습니다.',
      heading: '태그에서 실제 레이어까지',
      detail: '먼저 이미지 이름과 태그를 정규화합니다. 여러 플랫폼이 있는 인덱스에서는 대상 플랫폼에 맞는 매니페스트를 선택하고, 그 안의 설정과 레이어를 다이제스트로 식별합니다.',
    },
    65: {
      intro: 'nokd가 종료될 때 보관소 소켓이 닫히는 시점과 프로세스 종료를 회수하는 시점이 매우 가깝습니다. 어느 이벤트를 먼저 처리하느냐에 따라 같은 종료 과정에서도 콘솔 기록이 달라졌습니다.',
      heading: '기존 로그가 비어 있을 때의 의미',
      detail: '소켓 정리가 먼저 끝나면 나중에 실행되는 회수 경로에서 기록을 건너뛰었습니다. 재시작 시험에서 파일 디스크립터와 종료 코드는 두 순서 모두 유지됐으며 누락된 항목은 보관량을 알리는 로그였습니다.',
    },
    60: {
      intro: '컨테이너가 출력에 사용하던 파이프나 종료 상태는 관리 데몬이 다시 시작된 후에도 필요할 수 있습니다. 수명이 더 긴 nok-init이 이 정보를 맡아 데몬 재시작 전후를 연결합니다.',
      heading: '종료 기록을 구분하는 방법',
      detail: 'nok-init은 자식 프로세스를 최종 회수하기 전에 프로세스의 시작 시각을 읽습니다. PID가 나중에 재사용돼도 실행 시점을 함께 대조할 수 있어 다른 프로세스의 종료 기록과 구별할 수 있습니다.',
    },
    58: {
      intro: '컨테이너를 생성하는 시점과 실제 명령을 시작하는 시점을 나눴습니다. 호출자는 실행에 필요한 파일과 설정을 먼저 준비하고 준비가 끝난 컨테이너에 시작을 요청할 수 있습니다.',
      heading: '생성 단계에서 확인하는 항목',
      detail: '런타임이 컨테이너 ID와 마운트 옵션을 검사하고 실행 파일을 찾습니다. 준비 과정의 문제와 애플리케이션이 시작된 후 반환한 종료 결과를 구분해 살펴볼 수 있습니다.',
    },
    51: {
      intro: '같은 VM 이미지로 여러 노드를 시험할 때 각 노드의 설정 파일과 호스트에서 접속할 포트를 따로 지정할 수 있습니다. 설정 파일을 기본 디스크에 직접 넣지 않아도 됩니다.',
      heading: '호스트에서 VM으로 접속하는 예',
      detail: '--config-drive drive.img로 설정 디스크를 연결하고 --api-port 50443을 지정하면 호스트의 127.0.0.1:50443이 게스트의 50443 포트로 이어집니다. 이 예시는 QEMU 기본 DHCP 주소를 사용하는 구성입니다.',
    },
    49: {
      intro: '노드 이미지를 만든 뒤에도 노드별 인증서와 키를 설정 드라이브로 전달할 수 있습니다. 인증서 묶음을 적용하는 과정과 일반 머신 설정을 읽는 과정은 분리돼 있습니다.',
      heading: '인증서를 교체할 때',
      detail: 'pki/ca.crt, pki/node.crt, pki/node.key를 한 묶음으로 준비합니다. 내용이 같으면 파일을 다시 쓰지 않습니다. 드라이브에 pki 디렉터리가 없으면 노드에 저장된 인증서를 사용합니다.',
    },
    44: {
      intro: '노드가 늦게 응답할 때 부팅 완료 시각 하나만으로는 디스크 준비와 네트워크 연결 중 어디에서 지연이 생겼는지 알기 어렵습니다. 단계별 기록을 따라가면 두 사건 사이의 시간을 비교할 수 있습니다.',
      heading: '타임라인을 읽는 예',
      detail: 'state.done은 /var 준비가 끝난 시점이고 network.up은 첫 주소를 얻은 시점입니다. api.open은 관리 API가 열린 시점을 뜻합니다. 펌웨어 시간은 장치가 ACPI FPDT로 제공한 경우에만 표시됩니다.',
    },
    41: {
      intro: '커널과 루트 파일 시스템을 하나의 디스크 이미지에 담아 VM이 실제 디스크의 부팅 경로를 사용하도록 했습니다. 펌웨어가 읽는 영역과 운영체제가 사용하는 영역은 파티션으로 나뉩니다.',
      heading: '디스크의 처음 두 파티션',
      detail: '첫 번째 EFI 시스템 파티션은 FAT32 형식이며 x86_64 펌웨어가 찾는 기본 경로에 커널이 있습니다. 두 번째 ROOT-A 파티션에는 EROFS 이미지를 기록해 부팅 후 루트 파일 시스템으로 사용합니다.',
    },
    39: {
      intro: '운영체제 파일과 실행 중에 쌓이는 데이터를 분리해 노드가 부팅할 때마다 같은 디스크의 상태를 이어서 사용할 수 있습니다. 초기화 과정에서 데이터 저장 공간과 마운트 가능 여부를 확인합니다.',
      heading: '디스크 크기를 늘린 뒤',
      detail: '파티션 테이블까지 확장한 경우 변경을 반영하려고 한 번 재부팅합니다. 메모리 기반 /var로 대신 부팅했다면 로그와 /run/nok/var-in-memory에서 원인을 확인할 수 있습니다.',
    },
    37: {
      intro: '노드마다 다른 설정을 config.yaml 한 파일에 담아 부팅할 때 전달합니다. 설정을 읽는 동안만 드라이브를 읽기 전용으로 마운트하고 작업이 끝나면 바로 해제합니다.',
      heading: '같은 설정을 두 곳에 지정한 경우',
      detail: '드라이브의 설정과 nokd 실행 옵션이 겹치면 드라이브 값을 사용하고 경고를 남깁니다. 시간 서버는 DHCP 옵션 42를 먼저 확인한 뒤 드라이브 설정, 실행 옵션, 기본값 순으로 선택합니다.',
    },
    33: {
      intro: '같은 방식으로 인증서를 준비해도 macOS에서 생성한 일부 키만 TLS 초기화에 실패하는 현상이 있었습니다. 실패 원인을 연결 단계까지 기다리지 않고 인증 정보를 불러올 때 확인할 수 있게 했습니다.',
      heading: '문제가 간헐적으로 나타난 이유',
      detail: 'LibreSSL이 저장한 값의 길이는 키에 따라 달라졌고 당시 TLS 구현은 32바이트를 요구했습니다. 문제를 재현한 환경에서는 생성한 키 400개 중 하나가 31바이트였습니다. 이 경우 도구가 읽기 오류를 명시합니다.',
    },
    31: {
      intro: '노드가 네트워크 주소를 받은 뒤 시스템 시각을 맞추는 절차를 추가했습니다. 시간 서버가 응답하지 않더라도 노드에 접속해 상태를 확인할 수 있습니다.',
      heading: '시계 보정 기준',
      detail: '서버마다 네 번 질의하고 검사를 통과한 응답 중 왕복 시간이 가장 짧은 표본을 사용합니다. 오차가 128ms를 넘으면 시스템 시계를 한 번에 조정하고, 이보다 작은 오차는 다음 확인까지 그대로 둡니다.',
    },
    29: {
      intro: '자동으로 주소를 받는 노드와 관리자가 고정 주소를 지정한 노드를 같은 네트워크 서비스로 관리합니다. 주소를 처음 설정한 뒤에도 임대 만료나 설정 변경에 대응합니다.',
      heading: 'DHCP 임대가 끝나는 경우',
      detail: 'DHCP로 받은 주소에는 유효 기간을 반영합니다. nokd가 중단된 상태에서 임대가 만료돼도 커널이 주소를 제거합니다. 설정을 정리할 때는 nokd가 표시해 둔 주소와 경로만 대상으로 삼습니다.',
    },
    27: {
      intro: '관리자는 노드에 직접 로그인하지 않고 관리 머신에서 CLI로 상태를 확인할 수 있습니다. 조회와 전원 제어에 같은 대상 지정 방식과 클라이언트 인증서를 사용합니다.',
      heading: '대상 노드를 확인하는 방법',
      detail: '--node로 연결할 노드를 지정합니다. 기본 인증서 위치는 ~/.config/nokos/입니다. 재부팅과 전원 차단은 대상 노드 이름을 직접 입력해 확인하며 자동화 환경에서는 --yes로 확인 단계를 처리할 수 있습니다.',
    },
    25: {
      intro: '노드 관리 API는 연결한 사용자의 인증서에서 이름과 권한을 확인합니다. 운영자는 로그를 읽을 계정과 노드 전원을 제어할 계정에 서로 다른 권한을 부여할 수 있습니다.',
      heading: '인증서가 준비되지 않은 경우',
      detail: '인증서가 없거나 올바르지 않으면 nokd는 실행을 계속하면서 관리 API 연결을 열지 않습니다. 오류를 기록한 뒤 10초마다 다시 확인하므로 올바른 인증서가 준비되면 재시도할 수 있습니다.',
    },
    23: {
      intro: '재부팅 요청 이후에 서비스가 다시 시작되거나 파일을 쓰는 중에 전원이 꺼지는 상황을 줄이도록 종료 순서를 정했습니다. 서비스와 나머지 프로세스를 정리한 다음 저장 장치 처리를 진행합니다.',
      heading: '전원을 끄기 전 수행하는 작업',
      detail: '남은 데이터를 디스크에 동기화하고 파일 시스템을 마운트 해제한 뒤 루트를 읽기 전용으로 전환합니다. 단계가 실패하거나 멈추면 기록을 남기고 다음 단계로 넘어갑니다.',
    },
    21: {
      intro: '노드 관리 데몬이 예기치 않게 종료되면 관리 API에 접속할 수 없게 됩니다. 부팅 후에도 계속 실행되는 nok-init이 데몬의 종료 원인을 확인하고 재시작을 담당합니다.',
      heading: '정상 종료와 반복 실패의 차이',
      detail: '종료 코드가 0이면 정상 종료로 보고 다시 시작하지 않습니다. 비정상 종료가 반복되면 대기 간격을 두 배씩 늘립니다. 부모가 먼저 종료돼 nok-init에 인계된 자식 프로세스도 종료 시 회수합니다.',
    },
    15: {
      intro: '공통 설정과 가상 머신에 필요한 설정을 매번 수동으로 조합하는 대신 빌드 도구가 정해진 순서로 적용합니다. 같은 프로필을 사용하는 빌드에서 필요한 옵션이 실제 결과에 들어갔는지 확인할 수 있습니다.',
      heading: '빌드가 중단되는 조건',
      detail: '이 변경에서 빌드 도구는 Linux 6.18.66 소스를 받아 체크섬을 확인하고 tinyconfig에 설정 조각을 합쳤습니다. 최종 .config의 값이 요청한 값과 다르면 빌드를 실패 처리합니다.',
    },
    7: {
      intro: '관리 데몬과 네트워크가 올라오기 전에도 부팅 문제를 확인할 수 있도록 초기 프로세스가 콘솔과 커널 로그를 준비합니다. 마운트 과정에서 발생한 문제도 이 단계에서 기록합니다.',
      heading: 'PID 1로 실행될 때의 동작',
      detail: '초기 마운트는 nok-init이 시스템의 첫 프로세스인 PID 1로 실행될 때만 진행합니다. 일반 프로세스로 실행하면 마운트를 변경하지 않고 종료합니다. 초기화 후에는 PID 1이 계속 실행됩니다.',
    },
  },
  en: {
    196: {
      intro: 'A Ready node can still have problems with port forwarding, resource changes or remote commands. Kubernetes conformance testing exposed failures in all three paths.',
      heading: 'Why the worker count mattered',
      detail: 'A single worker passed 460 of 462 tests. The two remaining cases required at least two nodes. The team reran the same suite with two workers and allocated 2 GiB of memory to each worker and the control plane.',
    },
    193: {
      intro: 'A short-lived Job can finish and lose its cgroup while the node is collecting statistics. A single missing sample could then interrupt monitoring of unrelated services on the same node.',
      heading: 'How missing samples are handled',
      detail: 'After confirming that the directory is gone, nokd checks the sandbox again. Only a NotReady sandbox can return metadata without a Pod sample. Missing data for a Ready sandbox and read failures on existing files still surface as errors.',
    },
    172: {
      intro: 'An image may specify a default USER even when the runtime request names only a group. The CRI check now distinguishes the image default from an explicitly selected user.',
      heading: 'Examples of accepted requests',
      detail: 'A numeric UID of zero counts as an explicit choice. A username paired with a group is also valid. When the request omits the group override entirely, the runtime continues to resolve the image USER setting.',
    },
    167: {
      intro: 'A container can exit or change its networking environment while a monitoring client reads metrics. The collector checks process and namespace identity so that each measurement belongs to the intended workload.',
      heading: 'Missing values versus zero',
      detail: 'If the target disappears, the collector avoids reusing an earlier sample. Unreadable values stay missing, and traffic for the entire host network is excluded from individual Pod totals.',
    },
    159: {
      intro: 'A command killed during a non-interactive execution still needs a parent to collect its exit status. Previously, an unreaped process could keep the container’s init process waiting during shutdown.',
      heading: 'Launch ordering',
      detail: 'nokd prepares to receive the result before allowing the helper to launch the command. Even a command that terminates immediately now has a supervisor ready to collect its exit status.',
    },
    188: {
      intro: 'Containers in a Pod can share a process list, but commands and forwarded connections still need the correct execution context. This change addresses both paths for shared PID Pods.',
      heading: 'Connection lifetime',
      detail: 'Checks compared the namespace seen by the command and traced a round trip from the host to the Pod. After stopping the Pod, the checks covered both reusing an issued token and opening a new connection.',
    },
    163: {
      intro: 'A directory shared with a container may contain a separately mounted disk. Marking only the top directory read-only can leave that nested disk writable. The recursive option covers those mount boundaries.',
      heading: 'Isolation from the host',
      detail: 'The runtime clones the mount tree, marks the copy private and makes it read-only. It verifies the subtree after attaching the copy inside the container. Ordinary read-only mounts retain their existing behavior.',
    },
    161: {
      intro: 'Image-defined group memberships can change which files a workload can access even when its Pod configuration stays the same. The policy lets operators decide whether to inherit those memberships.',
      heading: 'Consistent execution and reporting',
      detail: 'The runtime saves a deduplicated group list in the container record. Initial execution, later ExecSync commands and ContainerStatus all use that list. Existing records retain the settings used when they were created.',
    },
    156: {
      intro: 'Stopping a container immediately after startup can race with installation of the application’s signal handler. A successful signal send could still leave the application waiting instead of starting a graceful shutdown.',
      heading: 'How the wait is bounded',
      detail: 'The runtime checks readiness every 2 ms. The window starts when the daemon records a successful start. Repeated stop requests for the same container do not each add another 50 ms.',
    },
    155: {
      intro: 'A container may report Running just as its workload starts applying the AppArmor label. Remote commands arriving during that brief interval could fail the profile check.',
      heading: 'What each retry verifies',
      detail: 'Every 10 ms the runtime compares the PID and start time to confirm it is still observing the same process. It also checks the expected policy bundle and enforcement mode, releasing the shared lock between checks.',
    },
    152: {
      intro: 'A shared Pod process namespace needs its own first process. The runtime now manages that process separately from the application commands running in the Pod.',
      heading: 'How init is tied to the sandbox',
      detail: 'The init process belongs to a specific sandbox generation. Start, status and shutdown operations use that generation to distinguish the current instance from an earlier instance of a recreated Pod.',
    },
    147: {
      intro: 'A client can disconnect while waiting for a container to stop. Previously, that could cancel the shutdown work itself and leave a process running past its grace period.',
      heading: 'Grace periods and client lifetime',
      detail: 'The daemon owns the stop task independently of the client connection. With 30 ms left, for example, it need not wait a full 100 ms polling interval. Forced termination still waits for the grace period to expire.',
    },
    146: {
      intro: 'An external resource manager needs to discover existing workloads as well as those created after it connects. NRI integration covers registration, initial synchronization and subsequent notifications.',
      heading: 'Changes while a plugin connects',
      detail: 'After registration and configuration, the plugin receives existing object state. Objects created during synchronization arrive as events after activation. Only nodes with configured plugins open the connection socket.',
    },
    143: {
      intro: 'Policy loading and profile transitions now work together so the runtime can check that a requested AppArmor policy actually takes effect when a container runs. Policies come from a bundle in the trusted node image.',
      heading: 'Checks before loading a policy',
      detail: 'The loader checks the bundle against the kernel release and policy ABI and verifies its SHA-256 digest. Policies already installed in the running kernel are left in place.',
    },
    129: {
      intro: 'Renaming a log file does not change the open file a process is writing to. The runtime now connects kubelet’s reopen request to the active log writer so new output can move to the replacement file.',
      heading: 'Who controls rotation',
      detail: 'Kubelet decides when to rotate CRI logs. nokd keeps the existing output stream and reopens its destination. Debug containers use the runtime’s size-based rotation policy.',
    },
    127: {
      intro: 'Changing only a running container’s CPU quota should preserve its current period and unrelated settings. Reusing defaults intended for a new container could reset values the caller had left out.',
      heading: 'A partial update in practice',
      detail: 'When a request supplies only the CPU quota or only the period, the runtime reads the other value from the current configuration. It also preserves the existing out-of-memory group setting during the update.',
    },
    125: {
      intro: 'Monitoring a busy node previously required separate requests for individual sandboxes. Clients can now select the scope of a single statistics request.',
      heading: 'When no Pods match',
      detail: 'An empty filter includes both Ready and NotReady sandboxes. Providing application and environment labels requires both to match. A query with no matches succeeds with an empty list.',
    },
    123: {
      intro: 'Adding up measurements from individual containers can give a different result from observing the Pod as a whole. The new response uses measurements from the Pod itself.',
      heading: 'Reading the memory fields',
      detail: 'The working set subtracts inactive file cache from current memory usage, with a floor of zero. Available memory is calculated only when the Pod has a finite memory limit.',
    },
    120: {
      intro: 'Containers using the same image can consume different amounts of resources. A list request first selects running containers, then collects measurements for each match.',
      heading: 'Why result counts can differ',
      detail: 'Combine a sandbox ID with an application label to inspect one application in a Pod. Exited containers are excluded, so the statistics response can be shorter than the full container list.',
    },
    118: {
      intro: 'Kubelet can request a sample for a specific container without collecting statistics for the entire node. The container ID identifies the workload to inspect.',
      heading: 'Timestamps and errors',
      detail: 'The timestamp is recorded after reading the statistics. A missing ID or a container that no longer exists produces an error, so a failed lookup is distinguishable from a valid zero reading.',
    },
    114: {
      intro: 'Troubleshooting a running application can involve starting a command, following an existing process or checking a network response. nokd now handles the CRI request for each operation.',
      heading: 'Choosing a connection',
      detail: 'ExecSync waits for one command to finish. Exec streams a new command’s input and output, while Attach connects to a process already running. Port forwarding reaches the application without launching a command in the container.',
    },
    112: {
      intro: 'After a worker registers, Pods scheduled there need network connectivity. This update coordinates the worker image and the test cluster’s networking configuration.',
      heading: 'Starting on a read-only root',
      detail: 'Kube-proxy mounts the host path /lib/modules. If the path was missing, startup could not create it on the read-only root. The image build now creates the empty directory in advance.',
    },
    109: {
      intro: 'The node image and configuration drive now provide the pieces needed to connect a worker without copying kubelet separately. Nodes without cluster settings skip kubelet startup.',
      heading: 'Node identity and registration',
      detail: 'Cluster configuration requires a hostname. Operators can supply DNS settings, a domain, labels and taints alongside the node name. Configuration checks catch label names that kubelet would reject.',
    },
    110: {
      intro: 'A container requested by kubelet must run inside a prepared Pod environment. The CRI service maps shared Pod resources and per-container settings to runtime operations.',
      heading: 'Resolving users and paths',
      detail: 'When a username is supplied, the runtime consults /etc/passwd and /etc/group inside the image. It also prepares requested devices, mounts and the resolv.conf and hostname files.',
    },
    107: {
      intro: 'Before starting a container, kubelet checks whether its image is present and pulls it if needed. The built-in image service handles lookup and layer preparation.',
      heading: 'What survives image deletion',
      detail: 'Different images can share layers. Before mounting a snapshot, the runtime records its lower layers. During cleanup it can identify data still required by existing containers even after an image is removed.',
    },
    104: {
      intro: 'A Pod’s shared network and hostname must outlive individual containers. NokOS ties those namespaces to a sandbox so they can be managed independently of application processes.',
      heading: 'Repeated requests for the same Pod',
      detail: 'The runtime checks the Pod identity and attempt number to reject duplicate creation. Status lookups accept a full ID or a distinguishing prefix, and the daemon reloads records after a restart.',
    },
    102: {
      intro: 'Several plugins may run in sequence to connect a Pod. The CNI runner reads their configuration and coordinates interface setup, address allocation and forwarding.',
      heading: 'Configuration selection',
      detail: 'The runner reads single-plugin conf files and multi-plugin conflist files. It selects the first valid file in filename order. If several CNI versions are offered, it selects the highest supported one.',
    },
    98: {
      intro: 'Kubelet and CNI plugins need writable configuration and state paths at runtime. The node supplies these paths while keeping the system image read-only.',
      heading: 'When writable paths appear',
      detail: 'After preparing /var, nok-init bind-mounts directories from it at /etc/cni/net.d, /opt/cni/bin and /etc/kubernetes. Tools use their usual paths while writes go to storage under /var.',
    },
    101: {
      intro: 'Before handing off a workload, kubelet checks which API the runtime supports and whether it is ready. nokd now has a local endpoint for this initial exchange.',
      heading: 'Checking the runtime connection',
      detail: 'The daemon opens a dedicated CRI socket alongside the management API and sets its permissions to 0600 before publishing it. RuntimeConfig reports the cgroupfs driver so kubelet can identify the node’s resource management mode.',
    },
    84: {
      intro: 'The new commands let operators run a temporary diagnostic program on a remote node and inspect the result. Image preparation and cleanup use the same management API connection.',
      heading: 'Read and execution permissions',
      detail: 'Readers can use ps and logs to inspect containers and their output. Pulling an image with pull or changing container state with run, stop or rm requires admin privileges.',
    },
    86: {
      intro: 'Resource limits depend on features supplied by the node kernel. The kernel build now enables additional options, and the runtime can inspect the interfaces actually exposed at boot.',
      heading: 'Checking I/O limits',
      detail: 'Block device throttling requires the cgroup I/O controller and io.max. The runtime checks both the controller list and the control files, including those needed for CPU limits and out-of-memory handling.',
    },
    83: {
      intro: 'A consistent record format helps tools follow output across long messages and file rotations. Each entry distinguishes standard output from errors and records when it was written.',
      heading: 'Reading across file rotation',
      detail: 'If the current file contains fewer lines than requested, the reader looks back through rotated files. It can then follow new output, preserving context around the rotation boundary.',
    },
    79: {
      intro: 'Applications may still be serving requests when the management daemon restarts. The runtime reconciles existing processes with saved records before resuming supervision.',
      heading: 'When a process ID is reused',
      detail: 'A new process can inherit the numeric PID of an exited process. Recovery checks the process handle and start time to identify the specific instance represented by the saved record.',
    },
    76: {
      intro: 'Container images build a filesystem by layering changes. If an upper layer removes a file, the final container should no longer see it even though the lower layer still contains it.',
      heading: 'How deletion crosses layers',
      detail: 'Removing a base configuration file in a later layer leaves a whiteout in the archive. Translating that marker during extraction hides the file in the merged view while preserving the original layer.',
    },
    75: {
      intro: 'The runtime limits the system calls and filesystem paths available to a workload before launching it. Process privileges and filesystem visibility are controlled separately.',
      heading: 'Masked and read-only paths',
      detail: 'A masked directory appears empty and read-only. A masked file is covered with /dev/null. Read-only paths keep their contents visible, with writes restricted by the mount settings.',
    },
    72: {
      intro: 'Per-container resource boundaries limit how much CPU time or memory one workload can consume. The runtime writes limits to the cgroup before starting the application.',
      heading: 'When a workload runs out of memory',
      detail: 'The runtime sets memory.oom.group so the kernel treats processes in the container as a group during an out-of-memory kill. After a forced exit, it checks memory.events for evidence of memory pressure.',
    },
    71: {
      intro: 'Image pulls now account for registry authentication and mirrors. For images with several layers, the client can start another transfer while an earlier layer is still downloading.',
      heading: 'Handling registry responses',
      detail: 'The client reads the registry’s authentication challenge to request a token. For retryable responses it can use Retry-After to schedule another attempt. Connections and response sizes are bounded.',
    },
    67: {
      intro: 'One image tag can refer to builds for several operating systems and processors. The image service distinguishes an index from an individual manifest to select the files for the node.',
      heading: 'From tag to layer',
      detail: 'The service normalizes the image name and tag. For a multi-platform index it selects the matching manifest, then identifies the configuration and layers by their digests.',
    },
    65: {
      intro: 'Vault socket closure and process reaping happen close together when nokd exits. The order in which these events were handled affected what appeared in the console.',
      heading: 'Interpreting older logs',
      detail: 'If socket cleanup finished first, the later reaping path skipped the report. Restart checks found the file descriptors and exit codes intact in both cases. The missing item was the count reported to the console.',
    },
    60: {
      intro: 'An output pipe or exit result may still be needed after the management daemon restarts. The longer-lived nok-init process holds that state across daemon lifetimes.',
      heading: 'Identifying an exit record',
      detail: 'Before it finishes reaping a child, nok-init reads the process start time. Comparing this timestamp alongside the PID helps distinguish an old exit record from a later process using the same number.',
    },
    58: {
      intro: 'Container creation and application startup are distinct operations. A caller can prepare the filesystem and configuration first, then request that the prepared container start.',
      heading: 'Checks during creation',
      detail: 'The runtime validates the container ID and mount options and looks up the executable. This separates setup problems from the exit result returned after the application starts.',
    },
    51: {
      intro: 'Multiple nodes can share one base image and use distinct configuration disks and host ports. The settings can be supplied when launching the VM instead of being embedded in its base disk.',
      heading: 'Connecting from the host',
      detail: 'Using --config-drive drive.img and --api-port 50443 connects the configuration disk and forwards 127.0.0.1:50443 on the host to guest port 50443. This example assumes the default QEMU DHCP address.',
    },
    49: {
      intro: 'Each node can receive its own certificate and key after the image has been built. The certificate bundle is processed separately from the general machine configuration.',
      heading: 'Replacing credentials',
      detail: 'Supply pki/ca.crt, pki/node.crt and pki/node.key together. Identical files are left in place. A drive without a pki directory leaves the node using its stored credentials.',
    },
    44: {
      intro: 'A single startup time cannot show whether storage preparation or network setup delayed a node. The timeline makes it possible to compare the interval between individual events.',
      heading: 'Reading the timeline',
      detail: 'state.done marks completion of /var setup, network.up marks the first address and api.open marks the management endpoint opening. Firmware timing appears only when supplied through ACPI FPDT.',
    },
    41: {
      intro: 'A single disk image now carries both the kernel and the root filesystem so a VM can follow the disk boot path. Firmware and the operating system read from separate partitions.',
      heading: 'The first two partitions',
      detail: 'The first partition is a FAT32 EFI system partition with the kernel at the default x86_64 firmware path. The second partition, ROOT-A, holds the EROFS image used as the root filesystem after boot.',
    },
    39: {
      intro: 'Separating operating system files from runtime data lets a node reuse its state on later boots from the same disk. Startup checks the storage and prepares it for mounting.',
      heading: 'After increasing the disk size',
      detail: 'If the partition table is expanded, the node reboots once to apply the change. If startup falls back to an in-memory /var, the log and /run/nok/var-in-memory record the reason.',
    },
    37: {
      intro: 'A node can receive its settings at boot through a single config.yaml file. The drive is mounted read-only while the configuration is read and unmounted immediately afterwards.',
      heading: 'Resolving duplicate settings',
      detail: 'Drive settings take precedence over conflicting nokd options and produce a warning. Time server selection checks DHCP option 42 first, followed by drive settings, command-line options and defaults.',
    },
    33: {
      intro: 'Some keys generated on macOS failed TLS initialization even though the same certificate preparation steps had worked before. The tools now surface the problem while loading credentials.',
      heading: 'Why the issue was intermittent',
      detail: 'The encoded length varied with the key, while the TLS implementation expected 32 bytes. In the reported reproduction, one of 400 generated keys used 31 bytes. The tools now identify the loading error in this case.',
    },
    31: {
      intro: 'Nodes now synchronize their system clocks after obtaining network access. Operators can still connect to inspect a node when its time source is unavailable.',
      heading: 'When the clock changes',
      detail: 'The client queries each server four times and selects the valid sample with the shortest round trip. An offset above 128 ms triggers a single clock adjustment. Smaller offsets wait for the next check.',
    },
    29: {
      intro: 'One network service handles nodes that obtain addresses automatically and nodes with static settings. It continues to handle lease expiry and changes after initial configuration.',
      heading: 'When a DHCP lease expires',
      detail: 'The assigned address carries its lease lifetime. The kernel removes it on expiry even if nokd is down. During cleanup, nokd targets only the addresses and routes that it marked as its own.',
    },
    27: {
      intro: 'Administrators can inspect a node from a management machine without an interactive login on the node. Queries and power controls share the same target selection and client credentials.',
      heading: 'Confirming the target',
      detail: 'Select the node with --node. The default credential directory is ~/.config/nokos/. Interactive reboot and power-off requests require typing the node name. Automation can supply --yes for confirmation.',
    },
    25: {
      intro: 'The node management API reads identity and permissions from the connecting user’s certificate. Operators can assign different permissions to log readers and users responsible for power controls.',
      heading: 'When credentials are unavailable',
      detail: 'With missing or invalid certificates, nokd keeps running while the management endpoint stays closed. It logs the error and checks again every ten seconds so setup can resume once valid credentials are available.',
    },
    23: {
      intro: 'Shutdown now follows an explicit sequence to avoid restarting services during a reboot or powering down while writes are pending. Storage cleanup follows service and process termination.',
      heading: 'Before power-off',
      detail: 'The system synchronizes pending writes, unmounts filesystems and switches the root to read-only. A failed or stalled step is logged before shutdown proceeds to the next step.',
    },
    21: {
      intro: 'An unexpected exit of the management daemon makes its API unavailable. The long-running nok-init process observes daemon exits and decides when to start another instance.',
      heading: 'Clean exits and repeated failures',
      detail: 'Exit code zero indicates a clean stop and does not trigger a restart. Repeated failures double the delay. The supervisor also reaps children adopted after their original parent exits.',
    },
    15: {
      intro: 'The build tool applies common and VM-specific settings in a defined order. Builds using the same profile can check that the requested options made it into the resulting kernel configuration.',
      heading: 'When the build stops',
      detail: 'This change fetched Linux 6.18.66, checked the source checksum and merged configuration fragments into tinyconfig. A mismatch between the requested settings and the final .config fails the build.',
    },
    7: {
      intro: 'The first process prepares console and kernel logging before the management daemon or network becomes available. This makes early mount failures visible during startup.',
      heading: 'Behavior as PID 1',
      detail: 'Early mounts run only when nok-init is the first process on the system. An ordinary invocation exits without changing mounts. Once initialization finishes, PID 1 remains running.',
    },
  },
} satisfies Record<Locale, Record<NoteNumber, NoteContext>>;

export function pageHref(locale: Locale, page: SitePage) {
  const path = pagePaths[page];
  if (locale === 'ko') return path;

  return path === '/' ? '/en' : `/en${path}`;
}

export function pageMetadata(locale: Locale, page: SitePage): Metadata {
  const { heading, description } = siteContent[locale].pages[page];

  return {
    title: page === 'home' ? heading : `${heading} | NokOS`,
    description,
  };
}
