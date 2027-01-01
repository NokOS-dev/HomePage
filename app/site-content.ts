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
      notesStatus: '주제별 변경 사항',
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
        description: '새 기능과 수정 사항, 검증 결과를 주제별로 확인하세요.',
      },
      performance: {
        label: '성능 지표',
        heading: '성능 지표',
        description: 'v0.3 MVP 검증 기간에 NokOS와 Talos 워커의 최초 Ready 시간과 노드 메모리 작업 집합을 비교했습니다.',
      },
    },
    notes: {
      back: '패치 노트 목록',
      workerSummary: '클러스터 합류와 Pod 네트워크 설정',
      registration: '설정 드라이브에 고유한 호스트 이름과 클러스터 API 주소, CA 인증서, 부트스트랩 토큰, DNS 정보를 지정합니다. 부팅 후 kubectl get nodes로 워커의 Ready 상태를 확인할 수 있습니다.',
      runtimeSummary: '컨테이너 실행, 리소스 제한, 로그 관리와 nokd 재시작 후 복구',
      systemSummary: 'UEFI 부팅, 디스크 확장, 네트워크 설정과 관리 API',
      fixesSummary: 'HostPort 전달, 리소스 변경 후 상태 표시와 WebSocket 명령 실행',
      testsSummary: '애플리케이션 실행 시험과 Kubernetes 적합성 테스트 462건',
      checked: 'MVP 검증일',
      worker: '쿠버네티스 워커',
      join: '설정 드라이브에 클러스터 정보를 넣고 부팅하면 kubelet이 내장 CRI 서버에 연결해 노드를 등록합니다. Flannel로 Pod 간 네트워크를 구성합니다.',
      runtime: '컨테이너 실행과 복구',
      containers: '내장 런타임이 컨테이너 생성부터 시작, 정지, 삭제까지 처리합니다.',
      debug: 'nokctl로 디버그용 이미지를 내려받아 실행하고, 실행 중인 컨테이너 목록과 로그를 확인하거나 컨테이너를 정지·삭제할 수 있습니다.',
      limits: 'cgroup v2로 컨테이너마다 메모리, CPU 사용량, 사용할 CPU 코어와 프로세스 수를 제한하고 사용 통계를 조회할 수 있습니다.',
      logs: '컨테이너의 표준 출력과 오류를 /var/log/pods에 CRI 형식으로 기록합니다. 로그 파일이 설정한 크기에 도달하면 새 파일에 기록을 이어갑니다.',
      recovery: 'nokd가 예기치 않게 종료돼도 컨테이너는 계속 실행됩니다. 다시 시작한 nokd가 기존 컨테이너를 찾아 관리를 재개합니다.',
      system: '부팅과 노드 관리',
      disk: 'QEMU에서 UEFI로 GPT 디스크 이미지를 부팅합니다. 운영체제 파일을 담은 EROFS 루트 파일 시스템은 읽기 전용으로 마운트합니다.',
      state: '쓰기 작업이 필요한 /var는 별도 STATE 파티션에 저장합니다. 가상 디스크를 키우면 다음 부팅 때 파티션이 자동으로 확장됩니다.',
      network: '네트워크 인터페이스 한 개에 DHCP 또는 고정 IP를 설정하고 DNS 서버를 지정할 수 있습니다.',
      api: '상호 TLS 인증을 적용한 관리 API로 노드 버전과 로그를 확인하고 재부팅하거나 전원을 끌 수 있습니다.',
      fixes: '수정 사항',
      ports: 'HostPort에 들어온 트래픽이 해당 Pod까지 전달되도록 포트 매핑을 수정했습니다. Pod 교체 후에도 같은 포트를 다시 사용할 수 있습니다.',
      resize: '컨테이너 리소스 제한을 변경하면 ContainerStatus가 cgroup과 프로세스에 실제로 적용된 값을 보고하도록 수정했습니다.',
      exec: '기존 channel.k8s.io 바이너리 WebSocket으로도 명령을 실행할 수 있습니다. 이 방식에서는 표준 입력과 TTY를 지원하지 않습니다.',
      tests: '검증 결과',
      apps: 'VM에서 nginx, Redis, PostgreSQL 공식 이미지를 실행해 CPU·메모리 제한과 nokd 강제 종료 후 컨테이너가 계속 실행되는지 확인했습니다.',
      conformance: 'x86_64 KVM 워커 2대에서 Kubernetes v1.37.4 적합성 테스트 462개를 모두 통과했습니다. 실패하거나 건너뛴 항목은 없습니다.',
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
      notesStatus: 'Changes by topic',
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
        description: 'Browse new features, fixes and test results by topic.',
      },
      performance: {
        label: 'Performance',
        heading: 'Performance',
        description: 'See how NokOS and Talos workers compared on time to first Ready and node memory working set during MVP validation.',
      },
    },
    notes: {
      back: 'Back to patch notes',
      workerSummary: 'Joining a cluster and setting up Pod networking',
      registration: 'Set a unique hostname, cluster API address, CA certificate, bootstrap token and DNS settings on the configuration drive. After boot, use kubectl get nodes to check that the worker is Ready.',
      runtimeSummary: 'Running containers, setting limits, rotating logs and recovering after a nokd restart',
      systemSummary: 'UEFI boot, disk expansion, network configuration and the management API',
      fixesSummary: 'HostPort forwarding, status after resource changes and WebSocket command execution',
      testsSummary: 'Application tests and 462 Kubernetes conformance checks',
      checked: 'MVP validated',
      worker: 'Kubernetes workers',
      join: 'When the configuration drive includes cluster settings, kubelet connects to the built-in CRI server and registers the node at boot. Flannel provides Pod networking.',
      runtime: 'Container runtime and recovery',
      containers: 'The built-in runtime handles container creation, startup, shutdown and removal.',
      debug: 'Use nokctl to pull and run debug images, list containers, inspect logs, and stop or remove containers.',
      limits: 'Set per-container limits on memory, CPU usage, available CPU cores and process count with cgroup v2, and inspect usage statistics.',
      logs: 'Standard output and errors are written to /var/log/pods in CRI format. Logs rotate when a file reaches the configured size.',
      recovery: 'Containers keep running if nokd exits unexpectedly. When nokd restarts, it finds the existing containers and resumes managing them.',
      system: 'Boot and node management',
      disk: 'QEMU boots the GPT disk image through UEFI. The EROFS root filesystem containing the OS is mounted read-only.',
      state: 'A separate STATE partition stores writable data under /var. After a virtual disk resize, the partition grows automatically on the next boot.',
      network: 'Configure one network interface with DHCP or a static IP address and specify DNS servers.',
      api: 'The management API uses mutual TLS. Use it to check the node version, read logs, reboot or power off the node.',
      fixes: 'Fixes',
      ports: 'Fixed HostPort forwarding so traffic reaches the intended Pod. A replacement Pod can reuse the same port.',
      resize: 'After a resource resize, ContainerStatus now reports the limits applied to the cgroup and process.',
      exec: 'Exec now accepts the legacy channel.k8s.io binary WebSocket protocol for commands without standard input or a TTY.',
      tests: 'Test results',
      apps: 'VM tests ran the official nginx, Redis and PostgreSQL images, checked CPU and memory limits, and confirmed that containers kept running after forced nokd termination.',
      conformance: 'Two x86_64 KVM workers passed all 462 Kubernetes v1.37.4 conformance tests with zero failures or skips.',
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
