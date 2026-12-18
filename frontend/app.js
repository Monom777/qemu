(() => {
  const App = () => window.go.main.App;

  const I18N = {
    uk: {
      settings: 'Налаштування',
      search_vm: 'Пошук VM...',
      new_vm: '+ Нова VM',
      new_disk: '+ Диск',
      empty_title: 'Немає вибраної машини',
      empty_sub: 'Вибери профіль зліва або створи нову VM.',
      console: 'Консоль',
      launch_cmd: 'Команда запуску',
      copy: 'Копіювати',
      autoscroll: 'Автоскрол',
      clear: 'Очистити',
      console_ph: 'Команда в консоль (-nographic / stdin)...',
      send: 'Надіслати',
      name: 'Назва',
      cpu_cores: 'CPU (ядра)',
      ram_label: "Пам'ять (RAM)",
      disk_field: 'Диск (.qcow2)',
      iso_field: 'ISO образ',
      browse: 'Огляд',
      whpx_desc: 'Апаратна віртуалізація Windows',
      headless_desc: 'Без вікна (-nographic)',
      advanced: 'Додатково',
      network: 'Мережа',
      boot_order: 'Завантаження',
      custom: 'Інше...',
      network_custom: 'Своя мережа',
      chip_gpu: 'VirtIO GPU',
      chip_tablet: 'USB планшет',
      chip_audio: 'Звук',
      chip_snap: 'Без запису',
      chip_noreboot: 'Без ребуту',
      cancel: 'Скасувати',
      save: 'Зберегти',
      create_disk_title: 'Створити qcow2 диск',
      disk_folder: 'Папка для диска',
      file_name: "Ім'я файлу",
      size_gb: 'Розмір (GB)',
      create: 'Створити',
      snap_ph: 'clean-base (літери/цифри)',
      snap_add: '+ Створити',
      close: 'Закрити',
      open_folder: 'Папка',
      change_disk: 'Замінити',
      resize_title: 'Розширити диск',
      resize_sub: 'Після розширення розтягни розділ всередині ОС',
      resize_btn: 'Розширити',
      disk_shrink_title: 'Зменшити диск',
      disk_shrink_sub: 'Спочатку зменши розділ/ФС всередині ОС, потім тут',
      disk_shrink_btn: 'Зменшити',
      disk_check: 'Перевірити',
      disk_compact: 'Стиснути',
      disk_backup: 'Бекап',
      convert_to: 'Конвертувати у',
      convert_btn: 'Конвертувати',
      settings_title: 'Налаштування',
      theme: 'Тема',
      theme_sub: 'Колір інтерфейсу і рамки вікна',
      theme_dark: 'Темна',
      theme_light: 'Світла',
      language: 'Мова',
      language_sub: 'Зберігається автоматично',
      open_config: 'Тека конфігів',
      done: 'Готово',
      yes: 'Так',
      confirm_title: 'Підтвердження',
      // Dynamic
      error: 'Помилка',
      list_empty: 'Список порожній.',
      not_found_filter: 'Нічого не знайдено.',
      log_empty: 'Лог порожній.',
      missing_bins: 'Не знайдено: {list}. Додай C:\\Program Files\\qemu в PATH або поклади бінарники поруч із програмою.',
      btn_start: 'Старт',
      btn_stop: 'Стоп',
      btn_force_kill: 'Force Kill',
      btn_edit: 'Редагувати',
      btn_disk: 'Диск',
      btn_snaps: 'Снапшоти',
      btn_delete: 'Видалити',
      spec_cpu_ram: 'CPU / RAM',
      spec_accel: 'Прискорення',
      spec_network: 'Мережа',
      spec_mode_boot: 'Режим / Boot',
      spec_disk: 'Диск',
      spec_iso: 'ISO',
      spec_not_found: 'не знайдено',
      vm_new_title: 'Нова VM',
      vm_edit_title: 'Редагувати: {name}',
      snaps_title: 'Снапшоти: {name}',
      disk_title: 'Диск: {name}',
      disk_not_set: 'У VM не вказано шлях до диска',
      disk_not_set_short: 'Диск не вказано',
      disk_fmt: 'Формат',
      disk_virt: 'Вірт. розмір',
      disk_actual: 'На диску',
      disk_cluster: 'Кластер',
      disk_backing: 'Backing file',
      toast_started: 'Запущено: {name}',
      toast_stopped_acpi: 'Надіслано ACPI shutdown: {name}',
      toast_stopped_force: 'Примусово зупинено: {name}',
      toast_deleted: 'Видалено: {name}',
      toast_saved_new: 'Створено: {name}',
      toast_saved_edit: 'Оновлено: {name}',
      toast_disk_created: 'Диск створено: {path}',
      toast_disk_changed: 'Диск оновлено',
      toast_op_done: '{label}: готово',
      toast_copied: 'Команду скопійовано',
      toast_copy_fail: 'Не вдалося скопіювати',
      toast_snap_created: 'Снапшот створено: {tag}',
      toast_snap_restored: 'Відновлено: {tag}',
      toast_snap_deleted: 'Видалено: {tag}',
      snaps_empty: 'Снапшотів немає.',
      err_size_min: 'Розмір має бути >= 1 GB',
      confirm_del_vm_title: 'Видалення VM',
      confirm_del_vm: 'Видалити профіль «{name}»?\nФайл диска залишиться на місці.',
      confirm_compact_title: 'Стиснення диска',
      confirm_compact: 'Стиснути .qcow2? Це може зайняти деякий час.',
      confirm_convert_title: 'Конвертація диска',
      confirm_convert: 'Створити копію диска у форматі {fmt}?',
      confirm_restore_title: 'Відновлення снапшоту',
      confirm_restore: 'Відновити стан диска до «{tag}»?',
      confirm_del_snap_title: 'Видалення снапшоту',
      confirm_del_snap: 'Видалити снапшот «{tag}»?',
      op_resize: 'Розширення',
      op_shrink: 'Зменшення',
      op_check: 'Перевірка',
      op_compact: 'Стиснення',
      op_backup: 'Бекап',
      op_convert: 'Конвертація',
      status_stopped: 'зупинено',
      status_running: 'працює',
      status_paused: 'пауза',
      btn_restore: 'Відновити',
      confirm_shrink_title: 'Зменшення диска',
      confirm_shrink: 'Зменшити диск на {gb} GB? Переконайся, що розділ всередині ОС уже зменшено, інакше дані можуть постраждати.',
      qemu_section: 'QEMU',
      qemu_section_sub: 'Завантажити та встановити QEMU для Windows',
      qemu_found: 'Знайдено: {path}',
      qemu_missing: 'QEMU не знайдено',
      qemu_download: 'Завантажити QEMU',
      qemu_refresh: 'Оновити',
      banner_download: 'Завантажити QEMU',
    },
    en: {
      settings: 'Settings',
      search_vm: 'Search VM...',
      new_vm: '+ New VM',
      new_disk: '+ Disk',
      empty_title: 'No machine selected',
      empty_sub: 'Select a profile on the left or create a new VM.',
      console: 'Console',
      launch_cmd: 'Launch command',
      copy: 'Copy',
      autoscroll: 'Auto-scroll',
      clear: 'Clear',
      console_ph: 'Send input to console (-nographic / stdin)...',
      send: 'Send',
      name: 'Name',
      cpu_cores: 'CPU (cores)',
      ram_label: 'Memory (RAM)',
      disk_field: 'Disk (.qcow2)',
      iso_field: 'ISO image',
      browse: 'Browse',
      whpx_desc: 'Windows hardware acceleration',
      headless_desc: 'No window (-nographic)',
      advanced: 'Advanced',
      network: 'Network',
      boot_order: 'Boot order',
      custom: 'Custom...',
      network_custom: 'Custom network',
      chip_gpu: 'VirtIO GPU',
      chip_tablet: 'USB tablet',
      chip_audio: 'Audio',
      chip_snap: 'Snapshot mode',
      chip_noreboot: 'No reboot',
      cancel: 'Cancel',
      save: 'Save',
      create_disk_title: 'Create qcow2 disk',
      disk_folder: 'Folder for disk',
      file_name: 'File name',
      size_gb: 'Size (GB)',
      create: 'Create',
      snap_ph: 'clean-base (letters/digits)',
      snap_add: '+ Create',
      close: 'Close',
      open_folder: 'Folder',
      change_disk: 'Replace',
      resize_title: 'Expand disk',
      resize_sub: 'Resize the partition inside the guest OS afterwards',
      resize_btn: 'Expand',
      disk_shrink_title: 'Shrink disk',
      disk_shrink_sub: 'Shrink the guest partition/filesystem first, then here',
      disk_shrink_btn: 'Shrink',
      disk_check: 'Check',
      disk_compact: 'Compact',
      disk_backup: 'Backup',
      convert_to: 'Convert to',
      convert_btn: 'Convert',
      settings_title: 'Settings',
      theme: 'Theme',
      theme_sub: 'Interface and window frame appearance',
      theme_dark: 'Dark',
      theme_light: 'Light',
      language: 'Language',
      language_sub: 'Saved automatically',
      open_config: 'Config folder',
      done: 'Done',
      yes: 'Yes',
      confirm_title: 'Confirmation',
      error: 'Error',
      list_empty: 'List is empty.',
      not_found_filter: 'Nothing found.',
      log_empty: 'Log is empty.',
      missing_bins: 'Not found: {list}. Add C:\\Program Files\\qemu to PATH or place binaries next to the app.',
      btn_start: 'Start',
      btn_stop: 'Stop',
      btn_force_kill: 'Force Kill',
      btn_edit: 'Edit',
      btn_disk: 'Disk',
      btn_snaps: 'Snapshots',
      btn_delete: 'Delete',
      spec_cpu_ram: 'CPU / RAM',
      spec_accel: 'Accel',
      spec_network: 'Network',
      spec_mode_boot: 'Mode / Boot',
      spec_disk: 'Disk',
      spec_iso: 'ISO',
      spec_not_found: 'not found',
      vm_new_title: 'New VM',
      vm_edit_title: 'Edit: {name}',
      snaps_title: 'Snapshots: {name}',
      disk_title: 'Disk: {name}',
      disk_not_set: 'VM has no disk path set',
      disk_not_set_short: 'No disk path',
      disk_fmt: 'Format',
      disk_virt: 'Virtual size',
      disk_actual: 'On disk',
      disk_cluster: 'Cluster size',
      disk_backing: 'Backing file',
      toast_started: 'Started: {name}',
      toast_stopped_acpi: 'Sent ACPI shutdown: {name}',
      toast_stopped_force: 'Force stopped: {name}',
      toast_deleted: 'Deleted: {name}',
      toast_saved_new: 'Created: {name}',
      toast_saved_edit: 'Updated: {name}',
      toast_disk_created: 'Disk created: {path}',
      toast_disk_changed: 'Disk updated',
      toast_op_done: '{label}: done',
      toast_copied: 'Command copied',
      toast_copy_fail: 'Failed to copy',
      toast_snap_created: 'Snapshot created: {tag}',
      toast_snap_restored: 'Restored: {tag}',
      toast_snap_deleted: 'Deleted: {tag}',
      snaps_empty: 'No snapshots yet.',
      err_size_min: 'Size must be >= 1 GB',
      confirm_del_vm_title: 'Delete VM',
      confirm_del_vm: 'Delete profile "{name}"?\nThe disk file will remain untouched.',
      confirm_compact_title: 'Compact disk',
      confirm_compact: 'Compact .qcow2? This may take a while.',
      confirm_convert_title: 'Convert disk',
      confirm_convert: 'Create a copy of this disk in {fmt} format?',
      confirm_restore_title: 'Restore snapshot',
      confirm_restore: 'Restore disk state to "{tag}"?',
      confirm_del_snap_title: 'Delete snapshot',
      confirm_del_snap: 'Delete snapshot "{tag}"?',
      op_resize: 'Resize',
      op_shrink: 'Shrink',
      op_check: 'Check',
      op_compact: 'Compact',
      op_backup: 'Backup',
      op_convert: 'Convert',
      status_stopped: 'stopped',
      status_running: 'running',
      status_paused: 'paused',
      btn_restore: 'Restore',
      confirm_shrink_title: 'Shrink disk',
      confirm_shrink: 'Shrink disk by {gb} GB? Make sure the guest partition is already shrunk, otherwise data may be lost.',
      qemu_section: 'QEMU',
      qemu_section_sub: 'Download and install QEMU for Windows',
      qemu_found: 'Found: {path}',
      qemu_missing: 'QEMU not found',
      qemu_download: 'Download QEMU',
      qemu_refresh: 'Refresh',
      banner_download: 'Download QEMU',
    },
    ru: {
      settings: 'Настройки',
      search_vm: 'Поиск VM...',
      new_vm: '+ Новая VM',
      new_disk: '+ Диск',
      empty_title: 'Нет выбранной машины',
      empty_sub: 'Выбери профиль слева или создай новую VM.',
      console: 'Консоль',
      launch_cmd: 'Команда запуска',
      copy: 'Копировать',
      autoscroll: 'Автоскролл',
      clear: 'Очистить',
      console_ph: 'Команда в консоль (-nographic / stdin)...',
      send: 'Отправить',
      name: 'Название',
      cpu_cores: 'CPU (ядра)',
      ram_label: 'Память (RAM)',
      disk_field: 'Диск (.qcow2)',
      iso_field: 'ISO образ',
      browse: 'Обзор',
      whpx_desc: 'Аппаратная виртуализация Windows',
      headless_desc: 'Без окна (-nographic)',
      advanced: 'Дополнительно',
      network: 'Сеть',
      boot_order: 'Загрузка',
      custom: 'Другое...',
      network_custom: 'Своя сеть',
      chip_gpu: 'VirtIO GPU',
      chip_tablet: 'USB планшет',
      chip_audio: 'Звук',
      chip_snap: 'Без записи',
      chip_noreboot: 'Без ребута',
      cancel: 'Отмена',
      save: 'Сохранить',
      create_disk_title: 'Создать qcow2 диск',
      disk_folder: 'Папка для диска',
      file_name: 'Имя файла',
      size_gb: 'Размер (GB)',
      create: 'Создать',
      snap_ph: 'clean-base (буквы/цифры)',
      snap_add: '+ Создать',
      close: 'Закрыть',
      open_folder: 'Папка',
      change_disk: 'Заменить',
      resize_title: 'Расширить диск',
      resize_sub: 'После расширения растяни раздел внутри ОС',
      resize_btn: 'Расширить',
      disk_shrink_title: 'Уменьшить диск',
      disk_shrink_sub: 'Сначала уменьши раздел/ФС внутри ОС, потом тут',
      disk_shrink_btn: 'Уменьшить',
      disk_check: 'Проверить',
      disk_compact: 'Сжать',
      disk_backup: 'Бэкап',
      convert_to: 'Конвертировать в',
      convert_btn: 'Конвертировать',
      settings_title: 'Настройки',
      theme: 'Тема',
      theme_sub: 'Цвет интерфейса и рамки окна',
      theme_dark: 'Тёмная',
      theme_light: 'Светлая',
      language: 'Язык',
      language_sub: 'Сохраняется автоматически',
      open_config: 'Папка конфигов',
      done: 'Готово',
      yes: 'Да',
      confirm_title: 'Подтверждение',
      error: 'Ошибка',
      list_empty: 'Список пуст.',
      not_found_filter: 'Ничего не найдено.',
      log_empty: 'Лог пуст.',
      missing_bins: 'Не найдено: {list}. Добавь C:\\Program Files\\qemu в PATH или положи бинарники рядом с программой.',
      btn_start: 'Старт',
      btn_stop: 'Стоп',
      btn_force_kill: 'Force Kill',
      btn_edit: 'Редактировать',
      btn_disk: 'Диск',
      btn_snaps: 'Снапшоты',
      btn_delete: 'Удалить',
      spec_cpu_ram: 'CPU / RAM',
      spec_accel: 'Ускорение',
      spec_network: 'Сеть',
      spec_mode_boot: 'Режим / Boot',
      spec_disk: 'Диск',
      spec_iso: 'ISO',
      spec_not_found: 'не найдено',
      vm_new_title: 'Новая VM',
      vm_edit_title: 'Редактировать: {name}',
      snaps_title: 'Снапшоты: {name}',
      disk_title: 'Диск: {name}',
      disk_not_set: 'У VM не указан путь к диску',
      disk_not_set_short: 'Диск не указан',
      disk_fmt: 'Формат',
      disk_virt: 'Вирт. размер',
      disk_actual: 'На диске',
      disk_cluster: 'Кластер',
      disk_backing: 'Backing file',
      toast_started: 'Запущено: {name}',
      toast_stopped_acpi: 'Отправлен ACPI shutdown: {name}',
      toast_stopped_force: 'Принудительно остановлено: {name}',
      toast_deleted: 'Удалено: {name}',
      toast_saved_new: 'Создано: {name}',
      toast_saved_edit: 'Обновлено: {name}',
      toast_disk_created: 'Диск создан: {path}',
      toast_disk_changed: 'Диск обновлён',
      toast_op_done: '{label}: готово',
      toast_copied: 'Команда скопирована',
      toast_copy_fail: 'Не удалось скопировать',
      toast_snap_created: 'Снапшот создан: {tag}',
      toast_snap_restored: 'Восстановлено: {tag}',
      toast_snap_deleted: 'Удалено: {tag}',
      snaps_empty: 'Снапшотов нет.',
      err_size_min: 'Размер должен быть >= 1 GB',
      confirm_del_vm_title: 'Удаление VM',
      confirm_del_vm: 'Удалить профиль «{name}»?\nФайл диска останется на месте.',
      confirm_compact_title: 'Сжатие диска',
      confirm_compact: 'Сжать .qcow2? Это может занять некоторое время.',
      confirm_convert_title: 'Конвертация диска',
      confirm_convert: 'Создать копию диска в формате {fmt}?',
      confirm_restore_title: 'Восстановление снапшота',
      confirm_restore: 'Восстановить состояние диска до «{tag}»?',
      confirm_del_snap_title: 'Удаление снапшота',
      confirm_del_snap: 'Удалить снапшот «{tag}»?',
      op_resize: 'Расширение',
      op_shrink: 'Уменьшение',
      op_check: 'Проверка',
      op_compact: 'Сжатие',
      op_backup: 'Бэкап',
      op_convert: 'Конвертация',
      status_stopped: 'остановлена',
      status_running: 'работает',
      status_paused: 'пауза',
      btn_restore: 'Восстановить',
      confirm_shrink_title: 'Уменьшение диска',
      confirm_shrink: 'Уменьшить диск на {gb} GB? Убедись, что раздел внутри ОС уже уменьшен, иначе данные могут пострадать.',
      qemu_section: 'QEMU',
      qemu_section_sub: 'Скачать и установить QEMU для Windows',
      qemu_found: 'Найдено: {path}',
      qemu_missing: 'QEMU не найден',
      qemu_download: 'Скачать QEMU',
      qemu_refresh: 'Обновить',
      banner_download: 'Скачать QEMU',
    },
    pl: {
      settings: 'Ustawienia', search_vm: 'Szukaj VM...', new_vm: '+ Nowa VM', new_disk: '+ Dysk',
      empty_title: 'Nie wybrano maszyny', empty_sub: 'Wybierz profil po lewej lub utwórz nową VM.',
      console: 'Konsola', launch_cmd: 'Polecenie uruchomienia', copy: 'Kopiuj', autoscroll: 'Autoprzewijanie', clear: 'Wyczyść',
      console_ph: 'Wpisz do konsoli (-nographic / stdin)...', send: 'Wyślij', name: 'Nazwa', cpu_cores: 'CPU (rdzenie)',
      ram_label: 'Pamięć (RAM)', disk_field: 'Dysk (.qcow2)', iso_field: 'Obraz ISO', browse: 'Przeglądaj',
      whpx_desc: 'Akceleracja sprzętowa Windows', headless_desc: 'Bez okna (-nographic)', advanced: 'Zaawansowane',
      network: 'Sieć', boot_order: 'Kolejność bootowania', custom: 'Inne...', network_custom: 'Własna sieć',
      chip_gpu: 'VirtIO GPU', chip_tablet: 'Tablet USB', chip_audio: 'Dźwięk', chip_snap: 'Bez zapisu', chip_noreboot: 'Bez restartu',
      cancel: 'Anuluj', save: 'Zapisz', create_disk_title: 'Utwórz dysk qcow2', disk_folder: 'Folder dysku', file_name: 'Nazwa pliku', size_gb: 'Rozmiar (GB)', create: 'Utwórz',
      snap_ph: 'clean-base (litery/cyfry)', snap_add: '+ Utwórz', close: 'Zamknij', open_folder: 'Folder', change_disk: 'Zmień',
      resize_title: 'Powiększ dysk', resize_sub: 'Po powiększeniu rozszerz partycję w systemie gościa', resize_btn: 'Powiększ',
      disk_shrink_title: 'Zmniejsz dysk', disk_shrink_sub: 'Najpierw zmniejsz partycję/system plików w gościu, potem tu', disk_shrink_btn: 'Zmniejsz',
      disk_check: 'Sprawdź', disk_compact: 'Kompaktuj', disk_backup: 'Backup', convert_to: 'Konwertuj do', convert_btn: 'Konwertuj',
      settings_title: 'Ustawienia', theme: 'Motyw', theme_sub: 'Wygląd interfejsu i ramki okna', theme_dark: 'Ciemny', theme_light: 'Jasny',
      language: 'Język', language_sub: 'Zapisywane automatycznie', open_config: 'Folder konfiguracji', done: 'Gotowe', yes: 'Tak', confirm_title: 'Potwierdzenie',
      error: 'Błąd', list_empty: 'Lista jest pusta.', not_found_filter: 'Nic nie znaleziono.', log_empty: 'Log jest pusty.',
      missing_bins: 'Nie znaleziono: {list}. Dodaj C:\\Program Files\\qemu do PATH lub połóż binarki obok aplikacji.',
      btn_start: 'Start', btn_stop: 'Stop', btn_force_kill: 'Force Kill', btn_edit: 'Edytuj', btn_disk: 'Dysk', btn_snaps: 'Migawki', btn_delete: 'Usuń', btn_restore: 'Przywróć',
      spec_cpu_ram: 'CPU / RAM', spec_accel: 'Akceleracja', spec_network: 'Sieć', spec_mode_boot: 'Tryb / Boot', spec_disk: 'Dysk', spec_iso: 'ISO', spec_not_found: 'nie znaleziono',
      vm_new_title: 'Nowa VM', vm_edit_title: 'Edytuj: {name}', snaps_title: 'Migawki: {name}', disk_title: 'Dysk: {name}',
      disk_not_set: 'VM nie ma ustawionej ścieżki dysku', disk_not_set_short: 'Brak dysku', disk_fmt: 'Format', disk_virt: 'Rozmiar wirtualny', disk_actual: 'Na dysku', disk_cluster: 'Klaster', disk_backing: 'Backing file',
      toast_started: 'Uruchomiono: {name}', toast_stopped_acpi: 'Wysłano ACPI shutdown: {name}', toast_stopped_force: 'Zatrzymano siłowo: {name}', toast_deleted: 'Usunięto: {name}',
      toast_saved_new: 'Utworzono: {name}', toast_saved_edit: 'Zaktualizowano: {name}', toast_disk_created: 'Dysk utworzony: {path}', toast_disk_changed: 'Dysk zaktualizowany',
      toast_op_done: '{label}: gotowe', toast_copied: 'Skopiowano polecenie', toast_copy_fail: 'Nie udało się skopiować', toast_snap_created: 'Migawka utworzona: {tag}', toast_snap_restored: 'Przywrócono: {tag}', toast_snap_deleted: 'Usunięto: {tag}',
      snaps_empty: 'Brak migawek.', err_size_min: 'Rozmiar musi być >= 1 GB',
      confirm_del_vm_title: 'Usuwanie VM', confirm_del_vm: 'Usunąć profil „{name}”?\nPlik dysku pozostanie na miejscu.',
      confirm_compact_title: 'Kompaktowanie dysku', confirm_compact: 'Skompaktować .qcow2? Może to zająć trochę czasu.',
      confirm_convert_title: 'Konwersja dysku', confirm_convert: 'Utworzyć kopię dysku w formacie {fmt}?',
      confirm_restore_title: 'Przywracanie migawki', confirm_restore: 'Przywrócić stan dysku do „{tag}”?',
      confirm_del_snap_title: 'Usuwanie migawki', confirm_del_snap: 'Usunąć migawkę „{tag}”?',
      op_resize: 'Powiększanie', op_shrink: 'Zmniejszanie', op_check: 'Sprawdzanie', op_compact: 'Kompaktowanie', op_backup: 'Backup', op_convert: 'Konwersja',
      status_stopped: 'zatrzymana', status_running: 'działa', status_paused: 'pauza',
      confirm_shrink_title: 'Zmniejszanie dysku', confirm_shrink: 'Zmniejszyć dysk o {gb} GB? Upewnij się, że partycja w gościu jest już zmniejszona, inaczej możesz utracić dane.',
      qemu_section: 'QEMU', qemu_section_sub: 'Pobierz i zainstaluj QEMU dla Windows', qemu_found: 'Znaleziono: {path}', qemu_missing: 'Nie znaleziono QEMU', qemu_download: 'Pobierz QEMU', qemu_refresh: 'Odśwież', banner_download: 'Pobierz QEMU',
    },
    de: {
      settings: 'Einstellungen', search_vm: 'VM suchen...', new_vm: '+ Neue VM', new_disk: '+ Disk',
      empty_title: 'Keine Maschine ausgewählt', empty_sub: 'Wähle links ein Profil oder erstelle eine neue VM.',
      console: 'Konsole', launch_cmd: 'Startbefehl', copy: 'Kopieren', autoscroll: 'Autoscroll', clear: 'Leeren',
      console_ph: 'Eingabe an Konsole (-nographic / stdin)...', send: 'Senden', name: 'Name', cpu_cores: 'CPU (Kerne)',
      ram_label: 'Speicher (RAM)', disk_field: 'Disk (.qcow2)', iso_field: 'ISO-Abbild', browse: 'Durchsuchen',
      whpx_desc: 'Windows-Hardwarebeschleunigung', headless_desc: 'Kein Fenster (-nographic)', advanced: 'Erweitert',
      network: 'Netzwerk', boot_order: 'Boot-Reihenfolge', custom: 'Andere...', network_custom: 'Eigenes Netzwerk',
      chip_gpu: 'VirtIO GPU', chip_tablet: 'USB-Tablet', chip_audio: 'Audio', chip_snap: 'Kein Schreiben', chip_noreboot: 'Kein Neustart',
      cancel: 'Abbrechen', save: 'Speichern', create_disk_title: 'qcow2-Disk erstellen', disk_folder: 'Ordner für Disk', file_name: 'Dateiname', size_gb: 'Größe (GB)', create: 'Erstellen',
      snap_ph: 'clean-base (Buchstaben/Ziffern)', snap_add: '+ Erstellen', close: 'Schließen', open_folder: 'Ordner', change_disk: 'Ersetzen',
      resize_title: 'Disk vergrößern', resize_sub: 'Danach Partition im Gast-OS erweitern', resize_btn: 'Vergrößern',
      disk_shrink_title: 'Disk verkleinern', disk_shrink_sub: 'Zuerst Partition/Dateisystem im Gast verkleinern, dann hier', disk_shrink_btn: 'Verkleinern',
      disk_check: 'Prüfen', disk_compact: 'Komprimieren', disk_backup: 'Backup', convert_to: 'Konvertieren nach', convert_btn: 'Konvertieren',
      settings_title: 'Einstellungen', theme: 'Design', theme_sub: 'Oberfläche und Fensterrahmen', theme_dark: 'Dunkel', theme_light: 'Hell',
      language: 'Sprache', language_sub: 'Wird automatisch gespeichert', open_config: 'Konfigordner', done: 'Fertig', yes: 'Ja', confirm_title: 'Bestätigung',
      error: 'Fehler', list_empty: 'Liste ist leer.', not_found_filter: 'Nichts gefunden.', log_empty: 'Log ist leer.',
      missing_bins: 'Nicht gefunden: {list}. Füge C:\\Program Files\\qemu zum PATH hinzu oder lege Binaries neben die App.',
      btn_start: 'Start', btn_stop: 'Stopp', btn_force_kill: 'Force Kill', btn_edit: 'Bearbeiten', btn_disk: 'Disk', btn_snaps: 'Snapshots', btn_delete: 'Löschen', btn_restore: 'Wiederherstellen',
      spec_cpu_ram: 'CPU / RAM', spec_accel: 'Beschleunigung', spec_network: 'Netzwerk', spec_mode_boot: 'Modus / Boot', spec_disk: 'Disk', spec_iso: 'ISO', spec_not_found: 'nicht gefunden',
      vm_new_title: 'Neue VM', vm_edit_title: 'Bearbeiten: {name}', snaps_title: 'Snapshots: {name}', disk_title: 'Disk: {name}',
      disk_not_set: 'Bei der VM ist kein Disk-Pfad gesetzt', disk_not_set_short: 'Kein Disk-Pfad', disk_fmt: 'Format', disk_virt: 'Virtuelle Größe', disk_actual: 'Auf Disk', disk_cluster: 'Cluster', disk_backing: 'Backing-Datei',
      toast_started: 'Gestartet: {name}', toast_stopped_acpi: 'ACPI-Shutdown gesendet: {name}', toast_stopped_force: 'Hart gestoppt: {name}', toast_deleted: 'Gelöscht: {name}',
      toast_saved_new: 'Erstellt: {name}', toast_saved_edit: 'Aktualisiert: {name}', toast_disk_created: 'Disk erstellt: {path}', toast_disk_changed: 'Disk aktualisiert',
      toast_op_done: '{label}: fertig', toast_copied: 'Befehl kopiert', toast_copy_fail: 'Kopieren fehlgeschlagen', toast_snap_created: 'Snapshot erstellt: {tag}', toast_snap_restored: 'Wiederhergestellt: {tag}', toast_snap_deleted: 'Gelöscht: {tag}',
      snaps_empty: 'Keine Snapshots.', err_size_min: 'Größe muss >= 1 GB sein',
      confirm_del_vm_title: 'VM löschen', confirm_del_vm: 'Profil „{name}“ löschen?\nDie Disk-Datei bleibt erhalten.',
      confirm_compact_title: 'Disk komprimieren', confirm_compact: '.qcow2 komprimieren? Das kann etwas dauern.',
      confirm_convert_title: 'Disk konvertieren', confirm_convert: 'Kopie der Disk im Format {fmt} erstellen?',
      confirm_restore_title: 'Snapshot wiederherstellen', confirm_restore: 'Disk-Stand auf „{tag}“ zurücksetzen?',
      confirm_del_snap_title: 'Snapshot löschen', confirm_del_snap: 'Snapshot „{tag}“ löschen?',
      op_resize: 'Vergrößern', op_shrink: 'Verkleinern', op_check: 'Prüfen', op_compact: 'Komprimieren', op_backup: 'Backup', op_convert: 'Konvertieren',
      status_stopped: 'gestoppt', status_running: 'läuft', status_paused: 'pausiert',
      confirm_shrink_title: 'Disk verkleinern', confirm_shrink: 'Disk um {gb} GB verkleinern? Stelle sicher, dass die Gast-Partition bereits verkleinert ist, sonst können Daten verloren gehen.',
      qemu_section: 'QEMU', qemu_section_sub: 'QEMU für Windows herunterladen und installieren', qemu_found: 'Gefunden: {path}', qemu_missing: 'QEMU nicht gefunden', qemu_download: 'QEMU herunterladen', qemu_refresh: 'Aktualisieren', banner_download: 'QEMU herunterladen',
    },
    es: {
      settings: 'Ajustes', search_vm: 'Buscar VM...', new_vm: '+ Nueva VM', new_disk: '+ Disco',
      empty_title: 'No hay máquina seleccionada', empty_sub: 'Elige un perfil a la izquierda o crea una nueva VM.',
      console: 'Consola', launch_cmd: 'Comando de inicio', copy: 'Copiar', autoscroll: 'Auto-scroll', clear: 'Limpiar',
      console_ph: 'Enviar a consola (-nographic / stdin)...', send: 'Enviar', name: 'Nombre', cpu_cores: 'CPU (núcleos)',
      ram_label: 'Memoria (RAM)', disk_field: 'Disco (.qcow2)', iso_field: 'Imagen ISO', browse: 'Examinar',
      whpx_desc: 'Aceleración por hardware de Windows', headless_desc: 'Sin ventana (-nographic)', advanced: 'Avanzado',
      network: 'Red', boot_order: 'Orden de arranque', custom: 'Otro...', network_custom: 'Red personalizada',
      chip_gpu: 'VirtIO GPU', chip_tablet: 'Tableta USB', chip_audio: 'Audio', chip_snap: 'Sin escritura', chip_noreboot: 'Sin reinicio',
      cancel: 'Cancelar', save: 'Guardar', create_disk_title: 'Crear disco qcow2', disk_folder: 'Carpeta del disco', file_name: 'Nombre de archivo', size_gb: 'Tamaño (GB)', create: 'Crear',
      snap_ph: 'clean-base (letras/números)', snap_add: '+ Crear', close: 'Cerrar', open_folder: 'Carpeta', change_disk: 'Cambiar',
      resize_title: 'Ampliar disco', resize_sub: 'Después amplía la partición dentro del sistema invitado', resize_btn: 'Ampliar',
      disk_shrink_title: 'Reducir disco', disk_shrink_sub: 'Primero reduce la partición/sistema de archivos en el invitado, luego aquí', disk_shrink_btn: 'Reducir',
      disk_check: 'Comprobar', disk_compact: 'Compactar', disk_backup: 'Copia', convert_to: 'Convertir a', convert_btn: 'Convertir',
      settings_title: 'Ajustes', theme: 'Tema', theme_sub: 'Apariencia de la interfaz y marco de ventana', theme_dark: 'Oscuro', theme_light: 'Claro',
      language: 'Idioma', language_sub: 'Se guarda automáticamente', open_config: 'Carpeta de configuración', done: 'Listo', yes: 'Sí', confirm_title: 'Confirmación',
      error: 'Error', list_empty: 'La lista está vacía.', not_found_filter: 'Nada encontrado.', log_empty: 'El registro está vacío.',
      missing_bins: 'No encontrado: {list}. Añade C:\\Program Files\\qemu al PATH o coloca los binarios junto a la app.',
      btn_start: 'Iniciar', btn_stop: 'Detener', btn_force_kill: 'Force Kill', btn_edit: 'Editar', btn_disk: 'Disco', btn_snaps: 'Instantáneas', btn_delete: 'Eliminar', btn_restore: 'Restaurar',
      spec_cpu_ram: 'CPU / RAM', spec_accel: 'Aceleración', spec_network: 'Red', spec_mode_boot: 'Modo / Boot', spec_disk: 'Disco', spec_iso: 'ISO', spec_not_found: 'no encontrado',
      vm_new_title: 'Nueva VM', vm_edit_title: 'Editar: {name}', snaps_title: 'Instantáneas: {name}', disk_title: 'Disco: {name}',
      disk_not_set: 'La VM no tiene ruta de disco', disk_not_set_short: 'Sin disco', disk_fmt: 'Formato', disk_virt: 'Tamaño virtual', disk_actual: 'En disco', disk_cluster: 'Clúster', disk_backing: 'Archivo base',
      toast_started: 'Iniciada: {name}', toast_stopped_acpi: 'ACPI shutdown enviado: {name}', toast_stopped_force: 'Detenida a la fuerza: {name}', toast_deleted: 'Eliminada: {name}',
      toast_saved_new: 'Creada: {name}', toast_saved_edit: 'Actualizada: {name}', toast_disk_created: 'Disco creado: {path}', toast_disk_changed: 'Disco actualizado',
      toast_op_done: '{label}: listo', toast_copied: 'Comando copiado', toast_copy_fail: 'No se pudo copiar', toast_snap_created: 'Instantánea creada: {tag}', toast_snap_restored: 'Restaurada: {tag}', toast_snap_deleted: 'Eliminada: {tag}',
      snaps_empty: 'No hay instantáneas.', err_size_min: 'El tamaño debe ser >= 1 GB',
      confirm_del_vm_title: 'Eliminar VM', confirm_del_vm: '¿Eliminar el perfil «{name}»?\nEl archivo de disco se conservará.',
      confirm_compact_title: 'Compactar disco', confirm_compact: '¿Compactar .qcow2? Puede tardar un poco.',
      confirm_convert_title: 'Convertir disco', confirm_convert: '¿Crear una copia del disco en formato {fmt}?',
      confirm_restore_title: 'Restaurar instantánea', confirm_restore: '¿Restaurar el disco al estado «{tag}»?',
      confirm_del_snap_title: 'Eliminar instantánea', confirm_del_snap: '¿Eliminar la instantánea «{tag}»?',
      op_resize: 'Ampliar', op_shrink: 'Reducir', op_check: 'Comprobar', op_compact: 'Compactar', op_backup: 'Copia', op_convert: 'Convertir',
      status_stopped: 'detenida', status_running: 'en ejecución', status_paused: 'pausada',
      confirm_shrink_title: 'Reducir disco', confirm_shrink: '¿Reducir el disco en {gb} GB? Asegúrate de que la partición del invitado ya esté reducida o podrías perder datos.',
      qemu_section: 'QEMU', qemu_section_sub: 'Descargar e instalar QEMU para Windows', qemu_found: 'Encontrado: {path}', qemu_missing: 'QEMU no encontrado', qemu_download: 'Descargar QEMU', qemu_refresh: 'Actualizar', banner_download: 'Descargar QEMU',
    },
    fr: {
      settings: 'Paramètres', search_vm: 'Rechercher une VM...', new_vm: '+ Nouvelle VM', new_disk: '+ Disque',
      empty_title: 'Aucune machine sélectionnée', empty_sub: 'Choisis un profil à gauche ou crée une nouvelle VM.',
      console: 'Console', launch_cmd: 'Commande de lancement', copy: 'Copier', autoscroll: 'Défilement auto', clear: 'Effacer',
      console_ph: 'Envoyer à la console (-nographic / stdin)...', send: 'Envoyer', name: 'Nom', cpu_cores: 'CPU (cœurs)',
      ram_label: 'Mémoire (RAM)', disk_field: 'Disque (.qcow2)', iso_field: 'Image ISO', browse: 'Parcourir',
      whpx_desc: 'Accélération matérielle Windows', headless_desc: 'Sans fenêtre (-nographic)', advanced: 'Avancé',
      network: 'Réseau', boot_order: 'Ordre de démarrage', custom: 'Autre...', network_custom: 'Réseau personnalisé',
      chip_gpu: 'VirtIO GPU', chip_tablet: 'Tablette USB', chip_audio: 'Audio', chip_snap: 'Sans écriture', chip_noreboot: 'Sans redémarrage',
      cancel: 'Annuler', save: 'Enregistrer', create_disk_title: 'Créer un disque qcow2', disk_folder: 'Dossier du disque', file_name: 'Nom du fichier', size_gb: 'Taille (GB)', create: 'Créer',
      snap_ph: 'clean-base (lettres/chiffres)', snap_add: '+ Créer', close: 'Fermer', open_folder: 'Dossier', change_disk: 'Remplacer',
      resize_title: 'Agrandir le disque', resize_sub: 'Étends ensuite la partition dans le système invité', resize_btn: 'Agrandir',
      disk_shrink_title: 'Réduire le disque', disk_shrink_sub: 'Réduis d’abord la partition/système de fichiers dans l’invité, puis ici', disk_shrink_btn: 'Réduire',
      disk_check: 'Vérifier', disk_compact: 'Compacter', disk_backup: 'Sauvegarde', convert_to: 'Convertir en', convert_btn: 'Convertir',
      settings_title: 'Paramètres', theme: 'Thème', theme_sub: 'Apparence de l’interface et du cadre de fenêtre', theme_dark: 'Sombre', theme_light: 'Clair',
      language: 'Langue', language_sub: 'Enregistré automatiquement', open_config: 'Dossier de config', done: 'Terminé', yes: 'Oui', confirm_title: 'Confirmation',
      error: 'Erreur', list_empty: 'La liste est vide.', not_found_filter: 'Rien trouvé.', log_empty: 'Le journal est vide.',
      missing_bins: 'Introuvable : {list}. Ajoute C:\\Program Files\\qemu au PATH ou place les binaires à côté de l’app.',
      btn_start: 'Démarrer', btn_stop: 'Arrêter', btn_force_kill: 'Force Kill', btn_edit: 'Modifier', btn_disk: 'Disque', btn_snaps: 'Instantanés', btn_delete: 'Supprimer', btn_restore: 'Restaurer',
      spec_cpu_ram: 'CPU / RAM', spec_accel: 'Accélération', spec_network: 'Réseau', spec_mode_boot: 'Mode / Boot', spec_disk: 'Disque', spec_iso: 'ISO', spec_not_found: 'introuvable',
      vm_new_title: 'Nouvelle VM', vm_edit_title: 'Modifier : {name}', snaps_title: 'Instantanés : {name}', disk_title: 'Disque : {name}',
      disk_not_set: 'Aucun chemin de disque pour cette VM', disk_not_set_short: 'Pas de disque', disk_fmt: 'Format', disk_virt: 'Taille virtuelle', disk_actual: 'Sur le disque', disk_cluster: 'Cluster', disk_backing: 'Fichier de base',
      toast_started: 'Démarrée : {name}', toast_stopped_acpi: 'ACPI shutdown envoyé : {name}', toast_stopped_force: 'Arrêt forcé : {name}', toast_deleted: 'Supprimée : {name}',
      toast_saved_new: 'Créée : {name}', toast_saved_edit: 'Mise à jour : {name}', toast_disk_created: 'Disque créé : {path}', toast_disk_changed: 'Disque mis à jour',
      toast_op_done: '{label} : terminé', toast_copied: 'Commande copiée', toast_copy_fail: 'Échec de la copie', toast_snap_created: 'Instantané créé : {tag}', toast_snap_restored: 'Restauré : {tag}', toast_snap_deleted: 'Supprimé : {tag}',
      snaps_empty: 'Aucun instantané.', err_size_min: 'La taille doit être >= 1 GB',
      confirm_del_vm_title: 'Supprimer la VM', confirm_del_vm: 'Supprimer le profil « {name} » ?\nLe fichier disque sera conservé.',
      confirm_compact_title: 'Compacter le disque', confirm_compact: 'Compacter le .qcow2 ? Cela peut prendre du temps.',
      confirm_convert_title: 'Convertir le disque', confirm_convert: 'Créer une copie du disque au format {fmt} ?',
      confirm_restore_title: 'Restaurer l’instantané', confirm_restore: 'Restaurer le disque à l’état « {tag} » ?',
      confirm_del_snap_title: 'Supprimer l’instantané', confirm_del_snap: 'Supprimer l’instantané « {tag} » ?',
      op_resize: 'Agrandissement', op_shrink: 'Réduction', op_check: 'Vérification', op_compact: 'Compactage', op_backup: 'Sauvegarde', op_convert: 'Conversion',
      status_stopped: 'arrêtée', status_running: 'démarrée', status_paused: 'pause',
      confirm_shrink_title: 'Réduction du disque', confirm_shrink: 'Réduire le disque de {gb} GB ? Assure-toi que la partition invitée est déjà réduite, sinon des données peuvent être perdues.',
      qemu_section: 'QEMU', qemu_section_sub: 'Télécharger et installer QEMU pour Windows', qemu_found: 'Trouvé : {path}', qemu_missing: 'QEMU introuvable', qemu_download: 'Télécharger QEMU', qemu_refresh: 'Actualiser', banner_download: 'Télécharger QEMU',
    },
  };

  const SUPPORTED_LANGS = Object.keys(I18N);

  const state = {
    vms: [],
    selectedId: null,
    editingId: null,
    filter: '',
    ramUnit: 'GB',
    logLines: [],
    configDir: '',
    settings: {
      theme: 'dark',
      lang: 'uk',
      console_open: false,
      ram_unit: 'GB',
      auto_scroll: true,
    },
    lastHealth: null,
    lastActionBarKey: '',
  };

  const $ = (id) => document.getElementById(id);

  function t(key, vars = {}) {
    const dict = I18N[state.settings.lang] || I18N.uk;
    let str = dict[key] || I18N.uk[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function errMsg(err) {
    if (!err) return t('error');
    if (typeof err === 'string') return err;
    return err.message || String(err);
  }

  function toast(msg, isErr = false) {
    const el = document.createElement('div');
    el.className = 'toast' + (isErr ? ' err' : '');
    el.textContent = msg;
    $('toastWrap').appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  // Settings & Persistence
  function applyI18n() {
    document.documentElement.lang = state.settings.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPh);
    });
    $('btnSettings').title = t('settings');
    $('btnSettings').setAttribute('aria-label', t('settings'));
    if (state.lastHealth) {
      renderQemuStatus(state.lastHealth);
      renderHealthBanner(state.lastHealth);
    }
    renderList();
    renderDetail();
    if (state.logLines.length === 0) {
      $('logsBox').textContent = t('log_empty');
    }
  }

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelectorAll('[data-theme-val]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeVal === next);
    });
  }

  function applyLangSwitchUI(lang) {
    document.querySelectorAll('[data-lang-val]').forEach((b) => {
      b.classList.toggle('active', b.dataset.langVal === lang);
    });
  }

  function applyConsoleVisibility(open) {
    $('consoleCard').classList.toggle('hidden', !open);
    $('btnToggleConsole').classList.toggle('active', !!open);
  }

  function applySettingsToUI() {
    applyTheme(state.settings.theme);
    applyLangSwitchUI(state.settings.lang);
    applyConsoleVisibility(state.settings.console_open);
    $('autoScrollToggle').checked = state.settings.auto_scroll !== false;
    state.ramUnit = state.settings.ram_unit === 'MB' ? 'MB' : 'GB';
    document.querySelectorAll('.unit-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.unit === state.ramUnit);
    });
    applyI18n();
  }

  async function saveSettings(patch = {}) {
    const prev = state.settings;
    state.settings = { ...prev, ...patch };
    try {
      const saved = await App().SaveSettings(state.settings);
      if (saved) state.settings = saved;
      return true;
    } catch (err) {
      state.settings = prev;
      applySettingsToUI();
      toast(errMsg(err), true);
      return false;
    }
  }

  async function loadSettings() {
    try {
      const s = await App().GetSettings();
      if (s && typeof s === 'object') {
        state.settings = {
          theme: s.theme === 'light' ? 'light' : 'dark',
          lang: SUPPORTED_LANGS.includes(s.lang) ? s.lang : 'uk',
          console_open: !!s.console_open,
          ram_unit: s.ram_unit === 'MB' ? 'MB' : 'GB',
          auto_scroll: s.auto_scroll !== false,
        };
      }
    } catch {}
    applySettingsToUI();
  }

  // In-app confirm dialog
  let confirmResolver = null;
  function confirmDialog(message, { title = '', okText = '', danger = false } = {}) {
    $('confirmTitle').textContent = title || t('confirm_title');
    $('confirmText').textContent = message;
    const yesBtn = $('btnConfirmYes');
    yesBtn.textContent = okText || t('yes');
    yesBtn.className = danger ? 'btn btn-danger' : 'btn btn-primary';
    openModal('confirmModal');
    return new Promise((resolve) => {
      confirmResolver = resolve;
    });
  }
  function closeConfirm(result) {
    closeModal('confirmModal');
    if (confirmResolver) {
      const fn = confirmResolver;
      confirmResolver = null;
      fn(result);
    }
  }
  $('btnConfirmYes').addEventListener('click', () => closeConfirm(true));
  $('btnConfirmNo').addEventListener('click', () => closeConfirm(false));
  $('btnConfirmCancelX').addEventListener('click', () => closeConfirm(false));

  function openModal(id) { $(id).classList.remove('hidden'); }
  function closeModal(id) { $(id).classList.add('hidden'); }

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!$('confirmModal').classList.contains('hidden')) {
        closeConfirm(false);
        e.stopPropagation();
        return;
      }
      ['settingsModal', 'diskMgrModal', 'snapModal', 'diskModal', 'vmModal'].forEach((id) => {
        if (!$(id).classList.contains('hidden')) {
          closeModal(id);
          e.stopPropagation();
        }
      });
    }
  });

  function formatRAM(mb) {
    if (mb >= 1024 && mb % 1024 === 0) return `${mb / 1024} GB`;
    if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
    return `${mb} MB`;
  }

  function formatClusterSize(bytes) {
    if (!bytes || bytes <= 0) return '—';
    if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(bytes % 1048576 === 0 ? 0 : 1)} MiB`;
    if (bytes >= 1024) return `${Math.round(bytes / 1024)} KiB`;
    return `${bytes} B`;
  }

  function selectedVM() {
    return state.vms.find((v) => v.id === state.selectedId) || null;
  }

  // Settings Modal wiring
  $('btnSettings').addEventListener('click', () => {
    applyTheme(state.settings.theme);
    applyLangSwitchUI(state.settings.lang);
    openModal('settingsModal');
  });

  document.querySelectorAll('[data-theme-val]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const theme = btn.dataset.themeVal;
      applyTheme(theme);
      await saveSettings({ theme });
    });
  });

  document.querySelectorAll('[data-lang-val]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const lang = btn.dataset.langVal;
      state.settings.lang = lang;
      applyLangSwitchUI(lang);
      applyI18n();
      await saveSettings({ lang });
    });
  });

  $('btnOpenConfigDir').addEventListener('click', async () => {
    if (!state.configDir) return;
    try {
      await App().RevealInExplorer(state.configDir);
    } catch (err) {
      toast(errMsg(err), true);
    }
  });

  // QEMU installer (download + silent install with UAC)
  let qemuDownloading = false;
  function setQemuProgress(stage, percent, text, isErr = false) {
    const wrap = $('qemuProgressWrap');
    const bar = $('qemuProgressBar');
    const label = $('qemuProgressText');
    if (!wrap) return;
    const active = stage === 'download' || stage === 'install' || stage === 'listing';
    wrap.classList.toggle('hidden', !active);
    if (bar) bar.style.width = Math.max(0, Math.min(100, percent || 0)) + '%';
    if (label) {
      label.textContent = text || '';
      label.style.color = isErr ? 'var(--red)' : '';
    }
  }

  async function startQemuDownload() {
    if (qemuDownloading) return;
    qemuDownloading = true;
    const btn = $('btnQemuDownload');
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = '…';
    setQemuProgress('listing', 0, t('qemu_section_sub'));
    try {
      const msg = await App().InstallQEMU();
      toast(msg || 'QEMU OK');
      setQemuProgress('done', 100, msg || '');
      const h = await App().Health();
      state.lastHealth = h;
      renderQemuStatus(h);
      renderHealthBanner(h);
    } catch (err) {
      const msg = errMsg(err);
      toast(msg, true);
      setQemuProgress('error', 0, msg, true);
    } finally {
      qemuDownloading = false;
      btn.disabled = false;
      btn.textContent = orig;
    }
  }

  $('btnQemuDownload').addEventListener('click', startQemuDownload);
  $('btnQemuRefresh').addEventListener('click', async () => {
    try {
      const h = await App().RefreshQEMU();
      state.lastHealth = h;
      renderQemuStatus(h);
      renderHealthBanner(h);
      if (h.has_qemu && h.has_img) {
        toast(t('qemu_found', { path: h.qemu_path || '' }));
      } else {
        toast(t('qemu_missing'), true);
      }
    } catch (err) { toast(errMsg(err), true); }
  });

  // Console toggle & autoscroll persistence
  $('btnToggleConsole').addEventListener('click', async () => {
    const next = !state.settings.console_open;
    state.settings.console_open = next;
    applyConsoleVisibility(next);
    if (next && state.settings.auto_scroll) {
      const box = $('logsBox');
      box.scrollTop = box.scrollHeight;
    }
    await saveSettings({ console_open: next });
  });

  $('autoScrollToggle').addEventListener('change', async () => {
    const val = $('autoScrollToggle').checked;
    await saveSettings({ auto_scroll: val });
  });

  // Toggle cards
  function syncToggleCard(cardId, checkboxId) {
    $(cardId).classList.toggle('checked', $(checkboxId).checked);
  }
  $('fWHPX').addEventListener('change', () => syncToggleCard('cardWHPX', 'fWHPX'));
  $('fHeadless').addEventListener('change', () => syncToggleCard('cardHeadless', 'fHeadless'));

  // Custom stepper arrows
  document.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $(btn.dataset.step);
      const dir = parseInt(btn.dataset.dir, 10) || 1;
      let step = parseFloat(target.step);
      if (!step || Number.isNaN(step)) {
        step = target.id === 'fRAM' ? (state.ramUnit === 'GB' ? 0.5 : 256) : 1;
      }
      const min = target.min !== '' ? parseFloat(target.min) : -Infinity;
      const max = target.max !== '' ? parseFloat(target.max) : Infinity;
      const cur = parseFloat(target.value) || 0;
      let next = cur + dir * step;
      if (next < min) next = min;
      if (next > max) next = max;
      target.value = Number.isInteger(step) ? Math.round(next) : Math.round(next * 100) / 100;
      target.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });

  // Extra args chips
  function syncExtraChips() {
    const val = $('fExtra').value.trim();
    const norm = ' ' + val.replace(/\s+/g, ' ') + ' ';
    document.querySelectorAll('.extra-chip').forEach((chip) => {
      chip.classList.toggle('active', norm.includes(' ' + chip.dataset.arg.trim() + ' '));
    });
  }
  document.querySelectorAll('.extra-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const arg = chip.dataset.arg.trim();
      let cur = $('fExtra').value.trim().replace(/\s+/g, ' ');
      const norm = ' ' + cur + ' ';
      if (norm.includes(' ' + arg + ' ')) {
        cur = norm.replace(' ' + arg + ' ', ' ').trim().replace(/\s+/g, ' ');
      } else {
        cur = cur ? cur + ' ' + arg : arg;
      }
      $('fExtra').value = cur;
      syncExtraChips();
    });
  });
  $('fExtra').addEventListener('input', syncExtraChips);

  // RAM unit toggle (GB / MB)
  function setRAMUnit(unit, convert = true, persist = false) {
    if (state.ramUnit === unit && convert) return;
    const input = $('fRAM');
    const curVal = parseFloat(input.value) || 0;
    if (convert && curVal > 0) {
      if (unit === 'MB' && state.ramUnit === 'GB') {
        input.value = Math.round(curVal * 1024);
      } else if (unit === 'GB' && state.ramUnit === 'MB') {
        input.value = Math.round((curVal / 1024) * 100) / 100;
      }
    }
    state.ramUnit = unit;
    input.step = 'any';
    input.min = unit === 'GB' ? '0.125' : '128';
    document.querySelectorAll('.unit-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.unit === unit);
    });
    highlightRAMPreset();
    if (persist) saveSettings({ ram_unit: unit });
  }

  function currentRAMInMB() {
    const val = parseFloat($('fRAM').value) || 0;
    return state.ramUnit === 'GB' ? Math.round(val * 1024) : Math.round(val);
  }

  function highlightRAMPreset() {
    const mb = currentRAMInMB();
    document.querySelectorAll('#ramPresets .preset-pill').forEach((p) => {
      p.classList.toggle('active', parseInt(p.dataset.gb, 10) * 1024 === mb);
    });
  }

  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => setRAMUnit(btn.dataset.unit, true, true));
  });
  document.querySelectorAll('#ramPresets .preset-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const gb = parseInt(pill.dataset.gb, 10);
      $('fRAM').value = state.ramUnit === 'GB' ? gb : gb * 1024;
      highlightRAMPreset();
    });
  });
  $('fRAM').addEventListener('input', highlightRAMPreset);

  function renderQemuStatus(h) {
    const el = $('qemuStatus');
    if (!el) return;
    if (h && h.has_qemu && h.has_img) {
      el.textContent = t('qemu_found', { path: h.qemu_path || h.img_path || '' });
    } else if (h) {
      el.textContent = t('qemu_missing');
    } else {
      el.textContent = t('qemu_section_sub');
    }
  }

  function renderHealthBanner(h) {
    const banner = $('warnBanner');
    if (!h) {
      banner.classList.add('hidden');
      banner.textContent = '';
      return;
    }
    const missing = !h.has_qemu || !h.has_img;
    const storeErr = h.store_error ? String(h.store_error) : '';
    if (!missing && !storeErr) {
      banner.classList.add('hidden');
      banner.textContent = '';
      return;
    }
    banner.innerHTML = '';
    if (missing) {
      const miss = [];
      if (!h.has_qemu) miss.push('qemu-system-x86_64');
      if (!h.has_img) miss.push('qemu-img');
      const txt = document.createElement('span');
      txt.textContent = t('missing_bins', { list: miss.join(', ') });
      const btn = makeBtn(t('banner_download'), () => {
        openModal('settingsModal');
        startQemuDownload();
      }, 'btn-sm btn-primary');
      banner.append(txt, btn);
    }
    if (storeErr) {
      const errSpan = document.createElement('span');
      errSpan.textContent = `${t('error')}: ${storeErr}`;
      banner.appendChild(errSpan);
    }
    banner.classList.remove('hidden');
  }

  async function loadHealth() {
    try {
      const h = await App().Health();
      state.lastHealth = h;
      state.configDir = h.config_dir || '';
      $('envDots').innerHTML = `
        <span class="env-item"><span class="dot ${h.has_qemu ? 'ok' : 'err'}"></span>QEMU</span>
        <span class="env-item"><span class="dot ${h.has_img ? 'ok' : 'err'}"></span>IMG</span>
      `;
      $('configDirLabel').textContent = state.configDir;
      renderQemuStatus(h);
      renderHealthBanner(h);
    } catch {}
  }

  async function loadVMs() {
    try {
      const vms = await App().ListVMs();
      state.vms = Array.isArray(vms) ? vms : [];
      if (state.selectedId && !state.vms.some((v) => v.id === state.selectedId)) {
        state.selectedId = null;
      }
      if (!state.selectedId && state.vms.length > 0) {
        selectVM(state.vms[0].id);
        return;
      }
      renderList();
      renderDetail();
    } catch (err) {
      toast(errMsg(err), true);
    }
  }

  async function loadLogs(id) {
    state.logLines = [];
    const box = $('logsBox');
    box.textContent = t('log_empty');
    if (!id) return;
    try {
      const lines = await App().GetLogs(id);
      if (Array.isArray(lines) && lines.length > 0) {
        state.logLines = lines;
        box.textContent = lines.join('\n');
        if ($('autoScrollToggle').checked) box.scrollTop = box.scrollHeight;
      }
    } catch {}
  }

  function selectVM(id) {
    if (state.selectedId !== id) {
      state.selectedId = id;
      loadLogs(id);
    }
    renderList();
    renderDetail();
  }

  function renderList() {
    const list = $('vmList');
    const q = state.filter.trim().toLowerCase();
    const filtered = q ? state.vms.filter((v) => v.name.toLowerCase().includes(q)) : state.vms;
    list.innerHTML = '';
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'vm-item-sub';
      empty.style.padding = '10px 4px';
      empty.textContent = state.vms.length === 0 ? t('list_empty') : t('not_found_filter');
      list.appendChild(empty);
      return;
    }
    for (const vm of filtered) {
      const el = document.createElement('div');
      el.className = 'vm-item' + (vm.id === state.selectedId ? ' active' : '');
      const dotCls = vm.running ? (vm.paused ? 'paused' : 'running') : '';
      const sub = `${vm.cpu} vCPU / ${formatRAM(vm.ram_mb)}` + (vm.running && vm.uptime ? ` / ${vm.uptime}` : '');
      el.innerHTML = `
        <div class="vm-item-top">
          <span class="dot ${dotCls}"></span>
          <span class="vm-item-name"></span>
        </div>
        <div class="vm-item-sub tabular"></div>
      `;
      el.querySelector('.vm-item-name').textContent = vm.name;
      el.querySelector('.vm-item-sub').textContent = sub;
      el.addEventListener('click', () => selectVM(vm.id));
      list.appendChild(el);
    }
  }

  function makeBtn(label, onClick, cls = '') {
    const b = document.createElement('button');
    b.className = 'btn ' + cls;
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  function renderDetail() {
    const vm = selectedVM();
    if (!vm) {
      $('emptyState').classList.remove('hidden');
      $('detailView').classList.add('hidden');
      return;
    }
    $('emptyState').classList.add('hidden');
    $('detailView').classList.remove('hidden');

    $('vmTitle').textContent = vm.name;
    const pill = $('vmStatus');
    const stateName = vm.running ? (vm.paused ? 'paused' : 'running') : 'stopped';
    const stateLabel = vm.running ? t(vm.paused ? 'status_paused' : 'status_running') : t('status_stopped');
    pill.className = 'status-pill ' + (vm.running ? stateName : '');
    pill.querySelector('.dot').className = 'dot ' + (vm.running ? stateName : '');
    $('vmStatusText').textContent = stateLabel;
    $('vmRuntime').textContent = vm.running ? `pid=${vm.pid} · ${vm.uptime}` : '';

    const bar = $('actionBar');
    const actionKey = JSON.stringify({
      lang: state.settings.lang,
      id: vm.id, running: vm.running, paused: vm.paused, name: vm.name,
      cpu: vm.cpu, ram_mb: vm.ram_mb, disk_path: vm.disk_path, iso_path: vm.iso_path,
      accel: vm.accel, headless: vm.headless, network: vm.network, display: vm.display,
      boot_order: vm.boot_order, extra_args: vm.extra_args,
      disk_exists: vm.disk_exists, iso_exists: vm.iso_exists,
      disk_size_bytes: vm.disk_size_bytes, iso_size_bytes: vm.iso_size_bytes,
    });
    if (state.lastActionBarKey !== actionKey) {
      state.lastActionBarKey = actionKey;
      bar.innerHTML = '';
      if (vm.running) {
        bar.appendChild(makeBtn(t('btn_stop'), () => stopVM(vm, false)));
        bar.appendChild(makeBtn(t('btn_force_kill'), () => stopVM(vm, true), 'btn-danger'));
      } else {
        bar.appendChild(makeBtn(t('btn_start'), () => startVM(vm), 'btn-primary'));
        bar.appendChild(makeBtn(t('btn_edit'), () => openVMModal(vm)));
        bar.appendChild(makeBtn(t('btn_disk'), () => openDiskMgr(vm)));
        bar.appendChild(makeBtn(t('btn_snaps'), () => openSnapModal(vm)));
        bar.appendChild(makeBtn(t('btn_delete'), () => deleteVM(vm), 'btn-danger'));
      }
    }

    const specs = $('specsGrid');
    specs.innerHTML = '';
    const addSpec = (label, value, isErr = false, wide = false) => {
      const card = document.createElement('div');
      card.className = 'spec' + (wide ? ' span-wide' : '');
      const l = document.createElement('div');
      l.className = 'spec-label';
      l.textContent = label;
      const v = document.createElement('div');
      v.className = 'spec-val mono tabular' + (isErr ? ' err' : '');
      v.textContent = value;
      card.append(l, v);
      specs.appendChild(card);
    };

    addSpec(t('spec_cpu_ram'), `${vm.cpu} vCPU / ${formatRAM(vm.ram_mb)} (${vm.ram_mb} MB)`);
    addSpec(t('spec_accel'), vm.accel || 'whpx');
    addSpec(t('spec_network'), vm.network || '—');
    addSpec(t('spec_mode_boot'), `${vm.headless ? 'headless (-nographic)' : (vm.display || 'default')} / ${vm.boot_order || 'auto'}`);

    if (vm.disk_path) {
      const txt = vm.disk_exists ? `${vm.disk_path} (${vm.disk_size_human})` : `${vm.disk_path} [${t('spec_not_found')}]`;
      addSpec(t('spec_disk'), txt, !vm.disk_exists, true);
    } else {
      addSpec(t('spec_disk'), '—', false, true);
    }
    if (vm.iso_path) {
      const txt = vm.iso_exists ? `${vm.iso_path} (${vm.iso_size_human})` : `${vm.iso_path} [${t('spec_not_found')}]`;
      addSpec(t('spec_iso'), txt, !vm.iso_exists, true);
    }
    if (vm.extra_args) {
      addSpec('Extra args', vm.extra_args, false, true);
    }

    $('cmdBox').textContent = vm.command || '';
  }

  async function startVM(vm) {
    try {
      await App().StartVM(vm.id);
      toast(t('toast_started', { name: vm.name }));
      await loadLogs(vm.id);
      await loadVMs();
    } catch (err) { toast(errMsg(err), true); }
  }

  async function stopVM(vm, force) {
    try {
      await App().StopVM(vm.id, !!force);
      toast(t(force ? 'toast_stopped_force' : 'toast_stopped_acpi', { name: vm.name }));
      await loadVMs();
    } catch (err) { toast(errMsg(err), true); }
  }

  async function deleteVM(vm) {
    const ok = await confirmDialog(
      t('confirm_del_vm', { name: vm.name }),
      { title: t('confirm_del_vm_title'), okText: t('btn_delete'), danger: true }
    );
    if (!ok) return;
    try {
      await App().DeleteVM(vm.id);
      toast(t('toast_deleted', { name: vm.name }));
      if (state.selectedId === vm.id) state.selectedId = null;
      await loadVMs();
    } catch (err) { toast(errMsg(err), true); }
  }

  // VM Form Modal
  function syncNetworkCustom() {
    $('fNetworkCustomWrap').classList.toggle('hidden', $('fNetworkSelect').value !== 'custom');
  }
  $('fNetworkSelect').addEventListener('change', syncNetworkCustom);

  function openVMModal(vm) {
    $('vmFormErr').classList.add('hidden');
    if (vm) {
      state.editingId = vm.id;
      $('vmModalTitle').textContent = t('vm_edit_title', { name: vm.name });
      $('fName').value = vm.name;
      $('fCPU').value = vm.cpu;
      if (vm.ram_mb >= 1024 && vm.ram_mb % 512 === 0) {
        setRAMUnit('GB', false);
        $('fRAM').value = vm.ram_mb / 1024;
      } else {
        setRAMUnit('MB', false);
        $('fRAM').value = vm.ram_mb;
      }
      $('fDisk').value = vm.disk_path || '';
      $('fISO').value = vm.iso_path || '';
      $('fWHPX').checked = (vm.accel === 'whpx' || vm.accel === 'auto' || !vm.accel);
      $('fHeadless').checked = !!vm.headless;
      $('fBoot').value = vm.boot_order || 'auto';
      $('fExtra').value = vm.extra_args || '';

      const knownNets = ['user', 'user,hostfwd=tcp:127.0.0.1:2222-:22', 'none'];
      if (knownNets.includes(vm.network)) {
        $('fNetworkSelect').value = vm.network;
        $('fNetworkCustom').value = '';
      } else {
        $('fNetworkSelect').value = 'custom';
        $('fNetworkCustom').value = vm.network || '';
      }
    } else {
      state.editingId = null;
      $('vmModalTitle').textContent = t('vm_new_title');
      $('fName').value = '';
      $('fCPU').value = 2;
      const prefUnit = state.settings.ram_unit === 'MB' ? 'MB' : 'GB';
      setRAMUnit(prefUnit, false);
      $('fRAM').value = prefUnit === 'GB' ? 4 : 4096;
      $('fDisk').value = '';
      $('fISO').value = '';
      $('fWHPX').checked = true;
      $('fHeadless').checked = false;
      $('fNetworkSelect').value = 'user';
      $('fNetworkCustom').value = '';
      $('fBoot').value = 'auto';
      $('fExtra').value = '';
    }
    syncToggleCard('cardWHPX', 'fWHPX');
    syncToggleCard('cardHeadless', 'fHeadless');
    $('fAdvanced').open = false;
    syncExtraChips();
    syncNetworkCustom();
    highlightRAMPreset();
    openModal('vmModal');
    $('fName').focus();
  }

  $('vmForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    $('vmFormErr').classList.add('hidden');
    const netSel = $('fNetworkSelect').value;
    const payload = {
      id: state.editingId || '',
      name: $('fName').value.trim(),
      cpu: parseInt($('fCPU').value, 10) || 0,
      ram_mb: currentRAMInMB(),
      disk_path: $('fDisk').value.trim(),
      iso_path: $('fISO').value.trim(),
      accel: $('fWHPX').checked ? 'whpx' : 'tcg',
      headless: $('fHeadless').checked,
      network: netSel === 'custom' ? $('fNetworkCustom').value.trim() : netSel,
      display: 'default',
      boot_order: $('fBoot').value,
      extra_args: $('fExtra').value.trim(),
    };
    try {
      const saved = await App().SaveVM(payload);
      closeModal('vmModal');
      toast(t(state.editingId ? 'toast_saved_edit' : 'toast_saved_new', { name: saved.name }));
      state.selectedId = saved.id;
      await loadVMs();
      await loadLogs(saved.id);
    } catch (err) {
      $('vmFormErr').textContent = errMsg(err);
      $('vmFormErr').classList.remove('hidden');
    }
  });

  // Create Disk Modal
  function updateDiskPreview() {
    const dir = $('dDir').value.trim();
    const name = $('dName').value.trim() || 'disk.qcow2';
    const gb = parseInt($('dSizeGB').value, 10) || 20;
    const sep = dir && !dir.includes('\\') && dir.includes('/') ? '/' : '\\';
    const full = dir ? (dir.replace(/[\\/]+$/, '') + sep + name) : name;
    $('diskPreview').textContent = `qemu-img create -f qcow2 "${full}" ${gb}G`;
  }
  ['dDir', 'dName', 'dSizeGB'].forEach((id) => $(id).addEventListener('input', updateDiskPreview));

  function openDiskModal() {
    $('diskFormErr').classList.add('hidden');
    if (!$('dDir').value.trim()) {
      $('dDir').value = state.configDir || '';
    }
    $('dName').value = 'disk.qcow2';
    $('dSizeGB').value = 20;
    updateDiskPreview();
    openModal('diskModal');
    $('dName').focus();
  }

  $('diskForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const dir = $('dDir').value.trim();
    const name = $('dName').value.trim();
    const gb = parseInt($('dSizeGB').value, 10) || 0;
    if (gb < 1) {
      $('diskFormErr').textContent = t('err_size_min');
      $('diskFormErr').classList.remove('hidden');
      return;
    }
    const fullPath = dir ? `${dir.replace(/[\\/]+$/, '')}${dir.includes('\\') ? '\\' : '/'}${name}` : name;
    try {
      const created = await App().CreateDisk(fullPath, `${gb}G`);
      closeModal('diskModal');
      toast(t('toast_disk_created', { path: created }));
    } catch (err) {
      $('diskFormErr').textContent = errMsg(err);
      $('diskFormErr').classList.remove('hidden');
    }
  });

  // Disk Manager (.qcow2)
  async function loadDiskDetails(vm) {
    const stats = $('diskMgrStats');
    stats.innerHTML = '';
    $('diskMgrPath').textContent = vm.disk_path || t('disk_not_set_short');
    try {
      const d = await App().DiskDetails(vm.id);
      const items = [
        [t('disk_fmt'), d.format || '—', false],
        [t('disk_virt'), d.virtual_size_human || '—', false],
        [t('disk_actual'), d.actual_size_human || '—', false],
      ];
      if (d.cluster_size && d.cluster_size > 0) {
        items.push([t('disk_cluster'), formatClusterSize(d.cluster_size), false]);
      }
      if (d.backing_file) {
        items.push([t('disk_backing'), d.backing_file, true]);
      }
      for (const [k, v, wide] of items) {
        const card = document.createElement('div');
        card.className = 'spec' + (wide ? ' span-wide' : '');
        card.innerHTML = `<div class="spec-label"></div><div class="spec-val mono tabular"></div>`;
        card.querySelector('.spec-label').textContent = k;
        card.querySelector('.spec-val').textContent = v;
        stats.appendChild(card);
      }
      const curFmt = (d.format || '').toLowerCase();
      if (curFmt === 'raw') $('convertFormat').value = 'qcow2';
      else if (curFmt === 'qcow2') $('convertFormat').value = 'raw';
      else if (curFmt) $('convertFormat').value = 'qcow2';
      const compactBtn = $('btnDiskCompact');
      if (compactBtn) compactBtn.disabled = !!curFmt && curFmt !== 'qcow2';
    } catch (err) {
      const box = $('diskMgrOutput');
      box.textContent = errMsg(err);
      box.classList.remove('hidden');
    }
  }

  function highlightResizeQuick() {
    const val = parseInt($('resizeAddGB').value, 10) || 0;
    document.querySelectorAll('.resize-quick [data-addgb]').forEach((b) => {
      b.classList.toggle('active', parseInt(b.dataset.addgb, 10) === val);
    });
    const subVal = parseInt($('shrinkGB').value, 10) || 0;
    document.querySelectorAll('.resize-quick [data-subgb]').forEach((b) => {
      b.classList.toggle('active', parseInt(b.dataset.subgb, 10) === subVal);
    });
  }

  document.querySelectorAll('.resize-quick [data-addgb]').forEach((pill) => {
    pill.addEventListener('click', () => {
      $('resizeAddGB').value = parseInt(pill.dataset.addgb, 10);
      highlightResizeQuick();
    });
  });
  document.querySelectorAll('.resize-quick [data-subgb]').forEach((pill) => {
    pill.addEventListener('click', () => {
      $('shrinkGB').value = parseInt(pill.dataset.subgb, 10);
      highlightResizeQuick();
    });
  });
  $('resizeAddGB').addEventListener('input', highlightResizeQuick);
  $('shrinkGB').addEventListener('input', highlightResizeQuick);

  function openDiskMgr(vm) {
    if (!vm.disk_path) {
      toast(t('disk_not_set'), true);
      return;
    }
    $('diskMgrTitle').textContent = t('disk_title', { name: vm.name });
    $('diskMgrOutput').classList.add('hidden');
    $('diskMgrOutput').textContent = '';
    $('resizeAddGB').value = 10;
    $('shrinkGB').value = 5;
    $('btnDiskCompact').disabled = false;
    highlightResizeQuick();
    openModal('diskMgrModal');
    loadDiskDetails(vm);
  }

  async function runDiskOp(fn, labelKey, btn) {
    const vm = selectedVM();
    if (!vm) return;
    const orig = btn.textContent;
    btn.disabled = true;
    btn.textContent = '…';
    const box = $('diskMgrOutput');
    try {
      const out = await fn(vm);
      box.textContent = out || 'OK';
      box.classList.remove('hidden');
      toast(t('toast_op_done', { label: t(labelKey) }));
      await loadDiskDetails(vm);
      await loadVMs();
    } catch (err) {
      box.textContent = errMsg(err);
      box.classList.remove('hidden');
      toast(errMsg(err), true);
    } finally {
      btn.disabled = false;
      btn.textContent = orig;
    }
  }

  $('btnDiskReveal').addEventListener('click', async () => {
    const vm = selectedVM();
    if (!vm || !vm.disk_path) return;
    try {
      await App().RevealInExplorer(vm.disk_path);
    } catch (err) { toast(errMsg(err), true); }
  });

  $('btnDiskChange').addEventListener('click', async () => {
    const vm = selectedVM();
    if (!vm) return;
    try {
      const updated = await App().ChangeVMDisk(vm.id);
      if (updated && updated.disk_path !== vm.disk_path) {
        toast(t('toast_disk_changed'));
        await loadVMs();
        const fresh = selectedVM();
        if (fresh) loadDiskDetails(fresh);
      }
    } catch (err) { toast(errMsg(err), true); }
  });

  $('btnDiskResize').addEventListener('click', (e) => {
    const addGB = parseInt($('resizeAddGB').value, 10) || 0;
    if (addGB < 1) { toast(t('err_size_min'), true); return; }
    runDiskOp((vm) => App().ResizeDisk(vm.id, addGB), 'op_resize', e.currentTarget);
  });

  $('btnDiskShrink').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const subGB = parseInt($('shrinkGB').value, 10) || 0;
    if (subGB < 1) { toast(t('err_size_min'), true); return; }
    const ok = await confirmDialog(t('confirm_shrink', { gb: subGB }), {
      title: t('confirm_shrink_title'),
      okText: t('disk_shrink_btn'),
      danger: true,
    });
    if (!ok) return;
    runDiskOp((vm) => App().ShrinkDisk(vm.id, subGB), 'op_shrink', btn);
  });

  $('btnDiskCheck').addEventListener('click', (e) => {
    runDiskOp((vm) => App().CheckDisk(vm.id), 'op_check', e.currentTarget);
  });

  $('btnDiskCompact').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const ok = await confirmDialog(t('confirm_compact'), {
      title: t('confirm_compact_title'),
      okText: t('disk_compact'),
    });
    if (!ok) return;
    runDiskOp((vm) => App().CompactDisk(vm.id), 'op_compact', btn);
  });

  $('btnDiskBackup').addEventListener('click', (e) => {
    runDiskOp((vm) => App().BackupDisk(vm.id), 'op_backup', e.currentTarget);
  });

  $('btnDiskConvert').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const fmt = $('convertFormat').value;
    const ok = await confirmDialog(t('confirm_convert', { fmt }), {
      title: t('confirm_convert_title'),
      okText: t('convert_btn'),
    });
    if (!ok) return;
    runDiskOp((vm) => App().ConvertDisk(vm.id, fmt), 'op_convert', btn);
  });

  // Snapshots Modal
  function defaultSnapTag() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `snap-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
  }

  async function loadSnapshots(vm) {
    $('snapErr').classList.add('hidden');
    $('snapList').innerHTML = '';
    $('snapDiskLine').textContent = vm.disk_path || t('disk_not_set_short');
    try {
      const snaps = await App().ListSnapshots(vm.id);
      const list = Array.isArray(snaps) ? snaps : [];
      $('snapCount').textContent = String(list.length);
      if (list.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'vm-item-sub';
        empty.style.padding = '10px 2px';
        empty.textContent = t('snaps_empty');
        $('snapList').appendChild(empty);
        return;
      }
      for (const s of list) {
        const row = document.createElement('div');
        row.className = 'snap-item';
        const meta = document.createElement('div');
        meta.className = 'snap-meta';
        meta.innerHTML = `<div class="snap-tag mono"></div><div class="snap-info tabular"></div>`;
        meta.querySelector('.snap-tag').textContent = `${s.id}  ${s.tag}`;
        meta.querySelector('.snap-info').textContent = s.info || '—';

        const actions = document.createElement('div');
        actions.className = 'snap-actions';
        actions.appendChild(makeBtn(t('btn_restore'), async () => {
          const ok = await confirmDialog(t('confirm_restore', { tag: s.tag }), {
            title: t('confirm_restore_title'),
            okText: t('btn_restore'),
          });
          if (!ok) return;
          try {
            await App().RestoreSnapshot(vm.id, s.tag, s.id);
            toast(t('toast_snap_restored', { tag: s.tag }));
          } catch (err) {
            $('snapErr').textContent = errMsg(err);
            $('snapErr').classList.remove('hidden');
          }
        }, 'btn-sm'));
        actions.appendChild(makeBtn(t('btn_delete'), async () => {
          const ok = await confirmDialog(t('confirm_del_snap', { tag: s.tag }), {
            title: t('confirm_del_snap_title'),
            okText: t('btn_delete'),
            danger: true,
          });
          if (!ok) return;
          try {
            await App().DeleteSnapshot(vm.id, s.tag, s.id);
            toast(t('toast_snap_deleted', { tag: s.tag }));
            await loadSnapshots(vm);
          } catch (err) {
            $('snapErr').textContent = errMsg(err);
            $('snapErr').classList.remove('hidden');
          }
        }, 'btn-sm btn-danger'));

        row.append(meta, actions);
        $('snapList').appendChild(row);
      }
    } catch (err) {
      $('snapCount').textContent = '0';
      $('snapErr').textContent = errMsg(err);
      $('snapErr').classList.remove('hidden');
    }
  }

  function openSnapModal(vm) {
    $('snapModalTitle').textContent = t('snaps_title', { name: vm.name });
    $('snapNewTag').value = defaultSnapTag();
    openModal('snapModal');
    loadSnapshots(vm);
  }

  $('btnSnapCreate').addEventListener('click', async () => {
    const vm = selectedVM();
    if (!vm) return;
    const tag = $('snapNewTag').value.trim();
    if (!tag) return;
    try {
      await App().CreateSnapshot(vm.id, tag);
      $('snapNewTag').value = defaultSnapTag();
      toast(t('toast_snap_created', { tag }));
      await loadSnapshots(vm);
    } catch (err) {
      $('snapErr').textContent = errMsg(err);
      $('snapErr').classList.remove('hidden');
    }
  });

  // Native Wails File / Folder Dialogs
  $('btnBrowseDisk').addEventListener('click', async () => {
    try {
      const p = await App().PickDiskFile();
      if (p) $('fDisk').value = p;
    } catch (err) { toast(errMsg(err), true); }
  });
  $('btnBrowseISO').addEventListener('click', async () => {
    try {
      const p = await App().PickISOFile();
      if (p) $('fISO').value = p;
    } catch (err) { toast(errMsg(err), true); }
  });
  $('btnBrowseDiskDir').addEventListener('click', async () => {
    try {
      const p = await App().PickDirectory();
      if (p) { $('dDir').value = p; updateDiskPreview(); }
    } catch (err) { toast(errMsg(err), true); }
  });

  // Main buttons
  $('btnNewVM').addEventListener('click', () => openVMModal(null));
  $('btnEmptyNew').addEventListener('click', () => openVMModal(null));
  $('btnNewDisk').addEventListener('click', openDiskModal);
  $('searchInput').addEventListener('input', (e) => {
    state.filter = e.target.value;
    renderList();
  });
  $('btnCopyCmd').addEventListener('click', async () => {
    try {
      await App().CopyText($('cmdBox').textContent);
      toast(t('toast_copied'));
    } catch { toast(t('toast_copy_fail'), true); }
  });
  $('btnClearLogs').addEventListener('click', async () => {
    if (!state.selectedId) return;
    await App().ClearLogs(state.selectedId);
    state.logLines = [];
    $('logsBox').textContent = t('log_empty');
  });
  $('consoleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const vm = selectedVM();
    if (!vm) return;
    const text = $('consoleInput').value;
    if (!text) return;
    try {
      await App().SendInput(vm.id, text);
      $('consoleInput').value = '';
    } catch (err) { toast(errMsg(err), true); }
  });

  // Subscribe to Wails live events
  if (window.runtime && window.runtime.EventsOn) {
    window.runtime.EventsOn('vm:log', (payload) => {
      if (!payload || payload.vm_id !== state.selectedId) return;
      state.logLines.push(payload.line);
      if (state.logLines.length > 2000) state.logLines = state.logLines.slice(-2000);
      const box = $('logsBox');
      box.textContent = state.logLines.join('\n');
      if ($('autoScrollToggle').checked) box.scrollTop = box.scrollHeight;
    });
    window.runtime.EventsOn('vm:exit', () => {
      loadVMs();
    });
    window.runtime.EventsOn('qemu:download', (p) => {
      if (!p) return;
      const isErr = p.stage === 'error';
      setQemuProgress(p.stage, p.percent || 0, p.message || '', isErr);
    });
  }

  // Boot
  (async () => {
    await loadSettings();
    await loadHealth();
    await loadVMs();
    setInterval(loadVMs, 2000);
  })();
})();
