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
          'Kubernetes v1.37.4 시험 클러스터에서 Flannel v0.28.11과 nftables 모드의 kube-proxy를 사용했습니다. 읽기 전용 루트에서도 kube-proxy가 시작되도록 이미지에 /lib/modules 디렉터리를 미리 만들었습니다.',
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
          'The Kubernetes v1.37.4 test cluster used Flannel v0.28.11 and kube-proxy in nftables mode. The image now includes /lib/modules so kube-proxy can start on a read-only root filesystem.',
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
