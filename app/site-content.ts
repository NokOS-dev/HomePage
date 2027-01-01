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
      203: {
        title: '워커 등록과 상태 확인 절차 정리',
        changes: [
          '설정 드라이브에 고유한 호스트 이름과 클러스터 API 주소, CA 인증서, 부트스트랩 토큰, DNS 정보를 지정합니다. 부팅 후 kubectl get nodes로 워커의 Ready 상태를 확인할 수 있습니다.',
          '이미지 빌드 단계에 CNI 플러그인과 kubelet 준비 절차를 추가했습니다. 워커 등록 후 Ready 상태가 되지 않을 때 확인할 노드 이벤트와 네트워크 Pod도 안내합니다.',
        ],
      },
      196: {
        title: 'HostPort·리소스 변경·원격 실행 오류 수정',
        changes: [
          'HostPort에 들어온 트래픽이 해당 Pod까지 전달되도록 포트 매핑을 수정했습니다. Pod 교체 후에도 같은 포트를 다시 사용할 수 있습니다.',
          '컨테이너 리소스 제한을 변경하면 ContainerStatus가 cgroup과 프로세스에 실제로 적용된 값을 보고하도록 수정했습니다.',
          '기존 channel.k8s.io 바이너리 WebSocket으로도 명령을 실행할 수 있습니다. 이 방식에서는 표준 입력과 TTY를 지원하지 않습니다.',
          'x86_64 KVM 워커 2대에서 Kubernetes v1.37.4 적합성 테스트 462개를 모두 통과했습니다. 실패하거나 건너뛴 항목은 없습니다.',
        ],
      },
      112: {
        title: 'Flannel로 쿠버네티스 워커 연결',
        changes: [
          '설정 드라이브에 클러스터 정보를 넣고 부팅하면 kubelet이 내장 CRI 서버에 연결해 노드를 등록합니다. Flannel로 Pod 간 네트워크를 구성합니다.',
          'Kubernetes v1.37.4 시험 클러스터에서 Flannel v0.28.11과 nftables 모드의 kube-proxy를 사용했습니다. 읽기 전용 루트에서도 kube-proxy가 시작되도록 이미지에 /lib/modules 디렉터리를 미리 만들었습니다.',
        ],
      },
      89: {
        title: 'nginx·Redis·PostgreSQL 복구 시험',
        changes: [
          'VM에서 nginx, Redis, PostgreSQL 공식 이미지를 실행해 CPU·메모리 제한과 nokd 강제 종료 후 컨테이너가 계속 실행되는지 확인했습니다.',
          'nokd 재시작 후 세 서버 모두 기존 프로세스 ID를 유지했습니다. nginx의 HTTP 200 응답, Redis에 저장한 값, PostgreSQL의 SELECT 1 결과를 다시 확인했습니다.',
        ],
      },
      84: {
        title: 'nokctl로 디버그 컨테이너 관리',
        changes: [
          'nokctl로 디버그용 이미지를 내려받아 실행하고, 실행 중인 컨테이너 목록과 로그를 확인하거나 컨테이너를 정지·삭제할 수 있습니다.',
          '이미지 다운로드 진행 상황과 컨테이너 로그는 관리 API를 통해 스트리밍됩니다. 머신 설정에서 레지스트리 미러와 인증 정보를 지정할 수 있습니다.',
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
      72: {
        title: '컨테이너별 CPU·메모리 제한과 통계',
        changes: [
          'cgroup v2로 컨테이너마다 메모리, CPU 사용량, 사용할 CPU 코어와 프로세스 수를 제한하고 사용 통계를 조회할 수 있습니다.',
          'OCI 설정의 linux.resources에서 메모리, CPU, 프로세스 수 제한을 읽습니다. 지원 범위를 벗어난 필드는 오류로 처리합니다.',
        ],
      },
      58: {
        title: '내장 런타임에 컨테이너 수명 주기 관리 추가',
        changes: [
          '내장 런타임이 컨테이너 생성부터 시작, 정지, 삭제까지 처리합니다.',
          '컨테이너를 만들 때 설정과 ID를 검사합니다. 생성과 시작을 별도 작업으로 나눠 실행 전에 컨테이너를 준비할 수 있습니다.',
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
      29: {
        title: 'DHCP 임대 갱신과 고정 IP 복원',
        changes: [
          '네트워크 인터페이스 한 개에 DHCP 또는 고정 IP를 설정하고 DNS 서버를 지정할 수 있습니다.',
          'DHCP 임대 갱신과 만료를 처리합니다. 고정 IP는 30초마다 설정을 다시 적용해 삭제된 주소를 복원합니다. 네트워크 설정에 실패하면 5초 뒤 재시도합니다.',
        ],
      },
      25: {
        title: '노드 관리 API에 인증서 기반 권한 적용',
        changes: [
          '상호 TLS 인증을 적용한 관리 API로 노드 버전과 로그를 확인하고 재부팅하거나 전원을 끌 수 있습니다.',
          'reader는 버전과 로그를 조회할 수 있습니다. operator와 admin은 재부팅과 전원 차단도 요청할 수 있습니다. 전원 제어 요청은 거절되거나 실패해도 감사 로그에 남습니다.',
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
      203: {
        title: 'Worker registration and readiness checks',
        changes: [
          'Set a unique hostname, cluster API address, CA certificate, bootstrap token and DNS settings on the configuration drive. After boot, use kubectl get nodes to check that the worker is Ready.',
          'The guide now covers building the CNI plugins and kubelet. It also explains which node events and networking Pods to inspect if the worker stays NotReady.',
        ],
      },
      196: {
        title: 'Fixes for HostPort, resource resizing and remote commands',
        changes: [
          'Fixed HostPort forwarding so traffic reaches the intended Pod. A replacement Pod can reuse the same port.',
          'After a resource resize, ContainerStatus now reports the limits applied to the cgroup and process.',
          'Exec now accepts the legacy channel.k8s.io binary WebSocket protocol for commands without standard input or a TTY.',
          'Two x86_64 KVM workers passed all 462 Kubernetes v1.37.4 conformance tests with zero failures or skips.',
        ],
      },
      112: {
        title: 'Kubernetes worker networking with Flannel',
        changes: [
          'When the configuration drive includes cluster settings, kubelet connects to the built-in CRI server and registers the node at boot. Flannel provides Pod networking.',
          'The Kubernetes v1.37.4 test cluster used Flannel v0.28.11 and kube-proxy in nftables mode. The image now includes /lib/modules so kube-proxy can start on a read-only root filesystem.',
        ],
      },
      89: {
        title: 'Recovery tests for nginx, Redis and PostgreSQL',
        changes: [
          'VM tests ran the official nginx, Redis and PostgreSQL images, checked CPU and memory limits, and confirmed that containers kept running after forced nokd termination.',
          'All three servers kept their process IDs across the nokd restart. The tests rechecked the nginx HTTP 200 response, a stored Redis value and the result of SELECT 1 in PostgreSQL.',
        ],
      },
      84: {
        title: 'Debug container controls in nokctl',
        changes: [
          'Use nokctl to pull and run debug images, list containers, inspect logs, and stop or remove containers.',
          'The management API streams image pull progress and container logs. Machine settings now accept registry mirrors and credentials.',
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
      72: {
        title: 'Per-container CPU and memory limits and statistics',
        changes: [
          'Set per-container limits on memory, CPU usage, available CPU cores and process count with cgroup v2, and inspect usage statistics.',
          'The runtime reads memory, CPU and process limits from the OCI linux.resources settings. Unsupported fields produce an error.',
        ],
      },
      58: {
        title: 'Container lifecycle support in the built-in runtime',
        changes: [
          'The built-in runtime handles container creation, startup, shutdown and removal.',
          'The runtime checks the configuration and container ID at creation. Separate create and start operations let callers prepare a container before running it.',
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
      29: {
        title: 'DHCP lease renewal and static IP recovery',
        changes: [
          'Configure one network interface with DHCP or a static IP address and specify DNS servers.',
          'The network service handles DHCP renewal and expiry. It reapplies static settings every 30 seconds to restore missing addresses and retries failed configuration after five seconds.',
        ],
      },
      25: {
        title: 'Certificate-based access to the node management API',
        changes: [
          'The management API uses mutual TLS. Use it to check the node version, read logs, reboot or power off the node.',
          'Readers can inspect versions and logs. Operators and administrators can also request a reboot or shutdown. The audit log records power requests even when denied or unsuccessful.',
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
