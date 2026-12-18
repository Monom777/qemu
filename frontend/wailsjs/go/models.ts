export namespace main {
	
	export class DiskDetailsDTO {
	    path: string;
	    format: string;
	    virtual_size_human: string;
	    actual_size_human: string;
	    cluster_size: number;
	    backing_file: string;
	    raw: string;
	
	    static createFrom(source: any = {}) {
	        return new DiskDetailsDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.path = source["path"];
	        this.format = source["format"];
	        this.virtual_size_human = source["virtual_size_human"];
	        this.actual_size_human = source["actual_size_human"];
	        this.cluster_size = source["cluster_size"];
	        this.backing_file = source["backing_file"];
	        this.raw = source["raw"];
	    }
	}
	export class HealthDTO {
	    has_qemu: boolean;
	    has_img: boolean;
	    qemu_path: string;
	    img_path: string;
	    config_dir: string;
	    running: number;
	    store_error?: string;
	
	    static createFrom(source: any = {}) {
	        return new HealthDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.has_qemu = source["has_qemu"];
	        this.has_img = source["has_img"];
	        this.qemu_path = source["qemu_path"];
	        this.img_path = source["img_path"];
	        this.config_dir = source["config_dir"];
	        this.running = source["running"];
	        this.store_error = source["store_error"];
	    }
	}
	export class Settings {
	    theme: string;
	    lang: string;
	    console_open: boolean;
	    ram_unit: string;
	    auto_scroll: boolean;
	
	    static createFrom(source: any = {}) {
	        return new Settings(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.theme = source["theme"];
	        this.lang = source["lang"];
	        this.console_open = source["console_open"];
	        this.ram_unit = source["ram_unit"];
	        this.auto_scroll = source["auto_scroll"];
	    }
	}
	export class Snapshot {
	    id: number;
	    tag: string;
	    info: string;
	
	    static createFrom(source: any = {}) {
	        return new Snapshot(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.tag = source["tag"];
	        this.info = source["info"];
	    }
	}
	export class VM {
	    id: string;
	    name: string;
	    cpu: number;
	    ram_mb: number;
	    disk_path: string;
	    iso_path: string;
	    accel: string;
	    headless?: boolean;
	    network: string;
	    display?: string;
	    boot_order?: string;
	    disk_format?: string;
	    extra_args: string;
	
	    static createFrom(source: any = {}) {
	        return new VM(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.cpu = source["cpu"];
	        this.ram_mb = source["ram_mb"];
	        this.disk_path = source["disk_path"];
	        this.iso_path = source["iso_path"];
	        this.accel = source["accel"];
	        this.headless = source["headless"];
	        this.network = source["network"];
	        this.display = source["display"];
	        this.boot_order = source["boot_order"];
	        this.disk_format = source["disk_format"];
	        this.extra_args = source["extra_args"];
	    }
	}
	export class VMDTO {
	    id: string;
	    name: string;
	    cpu: number;
	    ram_mb: number;
	    disk_path: string;
	    iso_path: string;
	    accel: string;
	    headless?: boolean;
	    network: string;
	    display?: string;
	    boot_order?: string;
	    disk_format?: string;
	    extra_args: string;
	    running: boolean;
	    paused: boolean;
	    pid: number;
	    uptime: string;
	    disk_exists: boolean;
	    disk_size_bytes: number;
	    disk_size_human: string;
	    iso_exists: boolean;
	    iso_size_human: string;
	    command: string;
	
	    static createFrom(source: any = {}) {
	        return new VMDTO(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.name = source["name"];
	        this.cpu = source["cpu"];
	        this.ram_mb = source["ram_mb"];
	        this.disk_path = source["disk_path"];
	        this.iso_path = source["iso_path"];
	        this.accel = source["accel"];
	        this.headless = source["headless"];
	        this.network = source["network"];
	        this.display = source["display"];
	        this.boot_order = source["boot_order"];
	        this.disk_format = source["disk_format"];
	        this.extra_args = source["extra_args"];
	        this.running = source["running"];
	        this.paused = source["paused"];
	        this.pid = source["pid"];
	        this.uptime = source["uptime"];
	        this.disk_exists = source["disk_exists"];
	        this.disk_size_bytes = source["disk_size_bytes"];
	        this.disk_size_human = source["disk_size_human"];
	        this.iso_exists = source["iso_exists"];
	        this.iso_size_human = source["iso_size_human"];
	        this.command = source["command"];
	    }
	}

}

