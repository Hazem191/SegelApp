/* ============================================================
   سجل — app shell: strings, store, helpers, icons
   ============================================================ */
'use strict';

/* ---------- strings ---------- */
var STR = {
  ar: {
    app: 'سجل', tagline: 'حصص، طلاب، وحسابات',
    tab_home: 'الرئيسية', tab_students: 'الطلاب', tab_calendar: 'التقويم', tab_follow: 'المتابعة', tab_reports: 'التقارير', tab_lessons: 'الحصص',
    eval: 'التقييم', eval_optional: 'تقييم اختياري', rating: 'التقدير (من ٥)', tags: 'ملاحظات سريعة',
    tag_level: 'المستوى', tag_homework: 'الواجب', tag_behaviour: 'السلوك', tag_attendance: 'الحضور',
    note: 'ملاحظة', no_evals: 'مفيش تقييمات لسه', avg_rating: 'متوسط التقدير', month_report: 'تقرير الشهر',
    share: 'مشاركة', save_image: 'حفظ كصورة', tags_most: 'أهم الملاحظات', notes: 'ملاحظات', no_notes: 'مفيش ملاحظات',
    eval_hint: 'التقييم اختياري — لو مفيش تقييم، الحصة تتسجل عادي.',
    today_lessons: 'حصص النهاردة', today_none: 'مفيش حصص في الجدول النهاردة', log_it: 'سجّل', logged: 'اتسجلت',
    schedule: 'الجدول الأسبوعي', add_slot: 'إضافة ميعاد', slot_day: 'اليوم', slot_time: 'الوقت', slot_dur: 'المدة (دقيقة)',
    no_schedule: 'مفيش مواعيد ثابتة للطالب ده', schedule_hint: 'المواعيد دي بتظهر في «حصص النهاردة» وبتشغّل التنبيهات.',
    slot_hint: 'ممكن إضافة أكتر من ميعاد لنفس الطالب في أيام مختلفة.', minutes: 'دقيقة', yes: 'أيوه', no: 'لأ',
    notif_master: 'تنبيهات الحصص', notif_master_hint: 'تنبيه قبل الحصة وفي معادها.', notif_before: 'قبل الحصة بـ',
    notif_at_time: 'تنبيه في المعاد', notif_enable: 'اسمحي بالإشعارات', notif_granted: 'الإشعارات اتفعلت',
    notif_denied: 'الإشعارات مرفوضة من إعدادات الجهاز', notif_unsupported: 'المتصفح ده مش بيدعم الإشعارات',
    notif_note_android: 'التنبيهات بتوصل حتى لو التطبيق مقفول.',
    notif_note_granted: 'التنبيهات شغالة على الجهاز ده. على الآيفون بتوصل والتطبيق مفتوح أو قريب؛ لو قفلتيه تمامًا الأفضل تتأكد من «حصص النهاردة».',
    notif_note_denied: 'الإشعارات مرفوضة من إعدادات الجهاز. اسمحي بيها من إعدادات المتصفح أو الموبايل.',
    notif_note_unsupported: 'المتصفح ده مش بيدعم الإشعارات. حصص اليوم هتلاقيها جوه التطبيق.',
    notif_note_ask: 'الإشعارات محتاجة إذن — الضغط على الزرار اللي تحت.',
    log_quick: 'سجّل حصة', pick_students: 'اختار الطالب أو أكتر لو الحصة جماعية', save_n: 'سجّل {n} حصص', pick_one: 'اختار طالب واحد على الأقل',
    attended_short: 'حضر', log_absent: 'غاب', missed: 'غياب', lessons_total: 'الإجمالي', counts_title: 'عدد الحصص لكل طالب',
    lessons_empty: 'مفيش حصص الشهر ده', lessons_month: 'حصص الشهر', missed_month: 'غياب الشهر', all_lessons: 'كل الحصص',
    collected_month: 'المحصّل هذا الشهر', expected_month: 'المتوقع', of_expected: 'من',
    students_n: 'طالب', stat_students: 'الطلاب', stat_paid: 'دفعوا', stat_due: 'عليهم متبقي', stat_late: 'متأخرين',
    outstanding: 'مستحق عند الطلاب', outstanding_sub: 'إجمالي اللي لسه ماتحصّلش',
    quick_actions: 'إجراء سريع', add_lesson: 'تسجيل حصة', add_payment: 'تسجيل دفعة', add_student: 'طالب جديد',
    late_section: 'متأخرين', all: 'الكل', no_late: 'مفيش حد متأخر — كله تمام',
    no_late_sub: 'أي طالب يعدّي المدة اللي حددتها من غير ما يدفع هيظهر هنا لوحده.',
    search_students: 'دوّر بالاسم أو الرقم أو المادة',
    filter_all: 'الكل', filter_late: 'متأخر', filter_due: 'عليه متبقي', filter_paid: 'دفع',
    grade_filter: 'الصف', all_grades: 'كل الصفوف',
    no_students: 'لسه مفيش طلاب', no_students_sub: 'ابدأ بإضافة أول طالب، وبعد كده سجّل الحصص والدفعات وهتلاقي الحساب بيتم لوحده.',
    no_results: 'مفيش نتائج', no_results_sub: 'جرّب اسم تاني أو غيّر الفلتر.',
    lessons: 'الحصص', payments: 'الدفعات', overview: 'نظرة عامة', due_dates: 'الاستحقاقات',
    fee: 'قيمة الحصة/الشهر', mode: 'طريقة الحساب', mode_lesson: 'بالحصة', mode_month: 'بالشهر',
    phone: 'التليفون', call: 'اتصال', whatsapp: 'واتساب', remind: 'تذكير', edit: 'تعديل', del: 'حذف',
    total_paid: 'إجمالي المدفوع', last_payment: 'آخر دفعة', no_payments: 'مفيش دفعات لسه',
    no_lessons: 'مفيش حصص مسجّلة', attended: 'حضر', cancelled: 'ملغاة',
    paid_status: 'دفع', due_status: 'مستحق', late_status: 'متأخر',
    days_late: 'متأخر {n} يوم', days_late_one: 'متأخر يوم', since_due: 'من {d}',
    settled: 'الحساب مسدّد', credit: 'دفع زيادة',
    due_now: 'مستحق', paid_on: 'دفع',
    calendar_title: 'التقويم', legend_due: 'استحقاق', legend_paid: 'مدفوع', legend_late: 'متأخر', legend_start: 'بداية الحساب', start_day: 'بداية الحساب',
    nothing_day: 'مفيش حاجة النهاردة', due_on_day: 'استحقاقات اليوم',
    reports_title: 'التقارير', month: 'الشهر', report_expected: 'المستحق', report_paid: 'المحصّل',
    report_lessons: 'حصص', export_csv: 'تصدير الشهر (CSV)', backup: 'نسخة احتياطية',
    backup_sub: 'نزّل ملف فيه كل بياناتك واحفظه. ترجّعه في أي وقت أو على موبايل تاني.',
    export_json: 'تنزيل نسخة احتياطية', import_json: 'استرجاع من ملف',
    last_backup: 'آخر نسخة: {d}', never_backup: 'لسه ماخدتش نسخة',
    backup_reminder: 'بقالك {n} يوم من غير نسخة احتياطية. خد نسخة عشان بياناتك تبقى في أمان.',
    settings: 'الإعدادات', language: 'اللغة', late_days: 'بعد كام يوم يتحسب متأخر',
    late_days_hint: 'الطالب يظهر «متأخر» لو عدّى الرقم ده من تاريخ الاستحقاق وهو لسه مادفعش.',
    due_day: 'يوم الاستحقاق الشهري', currency: 'العملة', theme: 'المظهر', theme_auto: 'تلقائي', theme_light: 'فاتح', theme_dark: 'غامق',
    about: 'عن التطبيق', about_text: 'سجل — دفتر بسيط لمدرّس الدروس الخصوصية: طلاب، حصص، دفعات، ومين متأخر. كل البيانات على الموبايل نفسه، ويشتغل من غير نت.',
    reset_data: 'مسح كل البيانات', reset_confirm: 'ده هيمسح كل الطلاب والحصص والدفعات من الموبايل. متأكد؟',
    save: 'حفظ', cancel: 'إلغاء', close: 'إغلاق', confirm_del: 'متأكد من الحذف؟',
    new_student: 'طالب جديد', edit_student: 'تعديل بيانات الطالب',
    f_name: 'الاسم', f_name_ph: 'اسم الطالب', f_phone: 'رقم التليفون', f_phone_ph: '01xxxxxxxxx',
    f_grade: 'الصف / الفصل', f_subject: 'المادة', f_subject_ph: 'مثال: رياضيات',
    f_fee: 'قيمة الحصة', f_fee_month: 'قيمة الشهر', f_mode: 'طريقة الحساب',
    f_start: 'بدأ من', f_due_day: 'يوم الاستحقاق', f_notes: 'ملاحظات', f_notes_ph: 'أي حاجة تحب تفتكرها',
    new_lesson: 'تسجيل حصة', f_date: 'التاريخ', f_status: 'الحالة',
    new_payment: 'تسجيل دفعة', f_amount: 'المبلغ', f_amount_ph: '0',
    pay_full: 'المتبقي كله', amount_hint: 'المتبقي على الطالب: {n}',
    reminder_title: 'رسالة تذكير', copy: 'نسخ الرسالة', copied: 'تم نسخ الرسالة', open_whatsapp: 'فتح واتساب',
    saved: 'تم الحفظ', deleted: 'تم الحذف', err_name: 'اكتب اسم الطالب', err_amount: 'اكتب مبلغ صحيح', err_fee: 'اكتب قيمة صحيحة',
    archived: 'مؤرشف', archive: 'أرشفة', unarchive: 'رجّع للقائمة',
    waive: 'إعفاء الشهر ده', waive_hint: 'الشهر ده مش هيتحسب عليه', waived: 'معفى',
    add: 'إضافة', today: 'النهاردة', yesterday: 'امبارح',
    no_data: 'مفيش بيانات للشهر ده',
    rep_empty_title: 'الشهر ده لسه فاضي',
    rep_empty_sub: 'أول ما تضيف طالب وتسجّل أول حصة، هتلاقي هنا حساب الشهر كله: المحصّل، المستحق، والمتبقي.',
    rep_expected_of: 'من {n} متوقع',
    rep_remaining_amt: 'المتبقي {n}',
    rep_this_month: 'الشهر الحالي',
    rep_paid_full: 'مدفوع بالكامل',
    rep_partial: 'دفع جزء',
    backup_weekly: 'نسخة أسبوعية أوتوماتيك على الموبايل',
    backup_weekly_android: 'على أندرويد، سجل بيحفظ نسخة كاملة من بياناتك مرة كل أسبوع في مجلد «سجل» جوه الموبايل، من غير ما تفتح التطبيق. بتفضل موجودة لو التطبيق اتمسح، وممكن الرجوع ليها من هنا.',
    backup_weekly_ios: 'الآيفون مش بيسمح لتطبيق ويب يكتب ملفات على الجهاز لوحده، فمفيش نسخة أوتوماتيك هنا. نزّل نسخة كل فترة واحفظها في الملفات أو في iCloud.',
    restore_from_folder: 'استرجاع من نسخة على الجهاز',
    restore_folder_empty: 'مفيش نسخ أسبوعية على الجهاز لسه',
    restore_pick: 'اختار النسخة اللي تحب ترجّعها',
    restore_confirm: 'هيتم استبدال البيانات الحالية بالنسخة دي. تكمل؟',
    backup_now_done: 'اتحفظت نسخة على الجهاز',
    students_count: 'الطلاب', since: 'من', student_since: 'معاك من {d}',
    pay_now: 'تحصيل', charge_lesson: 'حصة', charge_month: 'شهر',
    empty_home_sub: 'أول ما تضيف طالب، هتلاقي هنا ملخص الشهر والمتأخرين.',
    install_hint: 'ثبّت التطبيق على الشاشة الرئيسية', install_sub: 'من Safari: زر المشاركة ← إضافة إلى الشاشة الرئيسية.',
    open_student: 'ملف الطالب', total: 'الإجمالي', remaining: 'المتبقي',
    confirm_reset: 'مسح', restore_done: 'تم استرجاع البيانات', restore_err: 'الملف ده مش نسخة صالحة',
    reminder_empty: 'الحساب مسدّد، مفيش حاجة تتذكّر بيها',
    due_today: 'مستحق النهاردة', overdue_by: 'فات {n} يوم',
    sort: 'الترتيب', sort_late: 'الأكثر تأخيرًا', sort_name: 'الاسم', sort_amount: 'الأكبر مبلغًا',
    lessons_this_month: 'حصص الشهر', stat_lessons_month: 'حصص الشهر'
  },
  en: {
    app: 'Segel', tagline: 'Lessons, students, accounts',
    tab_home: 'Home', tab_students: 'Students', tab_calendar: 'Calendar', tab_follow: 'Follow up', tab_reports: 'Reports', tab_lessons: 'Lessons',
    eval: 'Evaluation', eval_optional: 'Add an evaluation', rating: 'Rating (out of 5)', tags: 'Quick marks',
    tag_level: 'Level', tag_homework: 'Homework', tag_behaviour: 'Behaviour', tag_attendance: 'Attendance',
    note: 'Note', no_evals: 'No evaluations yet', avg_rating: 'Average rating', month_report: 'Monthly report',
    share: 'Share', save_image: 'Save as image', tags_most: 'Most frequent', notes: 'Notes', no_notes: 'No notes',
    eval_hint: 'The evaluation is optional — skip it and the lesson is still saved.',
    today_lessons: "Today's lessons", today_none: 'No lessons scheduled today', log_it: 'Log', logged: 'Logged',
    schedule: 'Weekly schedule', add_slot: 'Add a time', slot_day: 'Day', slot_time: 'Time', slot_dur: 'Length (minutes)',
    no_schedule: 'No fixed times for this student yet', schedule_hint: 'These times feed «Today\'s lessons» and the reminders.',
    slot_hint: 'A student can have more than one time, on different days.', minutes: 'min', yes: 'Yes', no: 'No',
    notif_master: 'Lesson reminders', notif_master_hint: 'A reminder before the lesson and at its time.', notif_before: 'Before the lesson by',
    notif_at_time: 'Reminder at the lesson time', notif_enable: 'Allow notifications', notif_granted: 'Notifications are on',
    notif_denied: 'Notifications are blocked in the device settings', notif_unsupported: 'This browser does not support notifications',
    notif_note_android: 'Reminders arrive even when the app is closed.',
    notif_note_granted: 'Reminders are on for this device. On iPhone they arrive while the app is open or recent; check «Today\'s lessons» if it is fully closed.',
    notif_note_denied: 'Notifications are blocked in the device settings. Allow them in the browser or phone settings.',
    notif_note_unsupported: 'This browser does not support notifications. Today\'s lessons are always inside the app.',
    notif_note_ask: 'Notification permission is still needed — tap the button below.',
    log_quick: 'Log a lesson', pick_students: 'Pick the student, or several for a shared lesson', save_n: 'Log {n} lessons', pick_one: 'Pick at least one student',
    attended_short: 'Present', log_absent: 'Absent', missed: 'Missed', lessons_total: 'Total', counts_title: 'Lessons per student',
    lessons_empty: 'No lessons this month', lessons_month: 'Lessons this month', missed_month: 'Missed this month', all_lessons: 'All lessons',
    collected_month: 'Collected this month', expected_month: 'Expected', of_expected: 'of',
    students_n: 'students', stat_students: 'Students', stat_paid: 'Paid', stat_due: 'Outstanding', stat_late: 'Late',
    outstanding: 'Owed by students', outstanding_sub: 'Total not yet collected',
    quick_actions: 'Quick actions', add_lesson: 'Log lesson', add_payment: 'Record payment', add_student: 'New student',
    late_section: 'Late students', all: 'All', no_late: 'Nobody is late — all clear',
    no_late_sub: 'A student shows here automatically once they pass your grace period unpaid.',
    search_students: 'Search name, phone or subject',
    filter_all: 'All', filter_late: 'Late', filter_due: 'Owes', filter_paid: 'Paid',
    grade_filter: 'Grade', all_grades: 'All grades',
    no_students: 'No students yet', no_students_sub: 'Add your first student, then log lessons and payments — the maths takes care of itself.',
    no_results: 'No matches', no_results_sub: 'Try another name or change the filter.',
    lessons: 'Lessons', payments: 'Payments', overview: 'Overview', due_dates: 'Due dates',
    fee: 'Fee', mode: 'Billing', mode_lesson: 'Per lesson', mode_month: 'Monthly',
    phone: 'Phone', call: 'Call', whatsapp: 'WhatsApp', remind: 'Remind', edit: 'Edit', del: 'Delete',
    total_paid: 'Total paid', last_payment: 'Last payment', no_payments: 'No payments yet',
    no_lessons: 'No lessons logged', attended: 'Attended', cancelled: 'Cancelled',
    paid_status: 'Paid', due_status: 'Due', late_status: 'Late',
    days_late: '{n} days late', days_late_one: '1 day late', since_due: 'since {d}',
    settled: 'Settled up', credit: 'In credit',
    due_now: 'Due', paid_on: 'Paid',
    calendar_title: 'Calendar', legend_due: 'Due', legend_paid: 'Paid', legend_late: 'Late', legend_start: 'Start', start_day: 'Account start',
    nothing_day: 'Nothing on this day', due_on_day: 'Due on this day',
    reports_title: 'Reports', month: 'Month', report_expected: 'Charged', report_paid: 'Collected',
    report_lessons: 'lessons', export_csv: 'Export month (CSV)', backup: 'Backup',
    backup_sub: 'Download a file with all your data. Restore it any time, or on another phone.',
    export_json: 'Download backup', import_json: 'Restore from file',
    last_backup: 'Last backup: {d}', never_backup: 'No backup yet',
    backup_reminder: 'It has been {n} days since your last backup. Keep a copy so your data is safe.',
    settings: 'Settings', language: 'Language', late_days: 'Days before a student counts as late',
    late_days_hint: 'A student shows as late once this many days pass after the due date unpaid.',
    due_day: 'Monthly due day', currency: 'Currency', theme: 'Appearance', theme_auto: 'Auto', theme_light: 'Light', theme_dark: 'Dark',
    about: 'About', about_text: 'Segel — a simple ledger for a private tutor: students, lessons, payments, who is late. Everything stays on the phone and works offline.',
    reset_data: 'Erase all data', reset_confirm: 'This erases every student, lesson and payment on this phone. Are you sure?',
    save: 'Save', cancel: 'Cancel', close: 'Close', confirm_del: 'Delete this?',
    new_student: 'New student', edit_student: 'Edit student',
    f_name: 'Name', f_name_ph: 'Student name', f_phone: 'Phone', f_phone_ph: '01xxxxxxxxx',
    f_grade: 'Grade / class', f_subject: 'Subject', f_subject_ph: 'e.g. Maths',
    f_fee: 'Fee per lesson', f_fee_month: 'Monthly fee', f_mode: 'Billing',
    f_start: 'Started on', f_due_day: 'Due day', f_notes: 'Notes', f_notes_ph: 'Anything to remember',
    new_lesson: 'Log a lesson', f_date: 'Date', f_status: 'Status',
    new_payment: 'Record a payment', f_amount: 'Amount', f_amount_ph: '0',
    pay_full: 'Full balance', amount_hint: 'Outstanding: {n}',
    reminder_title: 'Reminder message', copy: 'Copy message', copied: 'Message copied', open_whatsapp: 'Open WhatsApp',
    saved: 'Saved', deleted: 'Deleted', err_name: 'Enter the student name', err_amount: 'Enter a valid amount', err_fee: 'Enter a valid fee',
    archived: 'Archived', archive: 'Archive', unarchive: 'Restore',
    waive: 'Waive this month', waive_hint: 'This month will not be charged', waived: 'Waived',
    add: 'Add', today: 'Today', yesterday: 'Yesterday',
    no_data: 'No data for this month',
    rep_empty_title: 'Nothing in this month yet',
    rep_empty_sub: 'Once you add a student and log the first lesson, this page shows the whole month: collected, expected and remaining.',
    rep_expected_of: 'of {n} EGP expected',
    rep_remaining_amt: '{n} EGP remaining',
    rep_this_month: 'This month',
    rep_paid_full: 'Fully paid',
    rep_partial: 'Partly paid',
    backup_weekly: 'Automatic weekly backup on the phone',
    backup_weekly_android: 'On Android, Segel saves a full copy of your data once a week into a «Segel» folder on the phone, without you opening the app. It survives an uninstall, and you can restore it from here.',
    backup_weekly_ios: 'iPhone does not let a web app write files to the device by itself, so there is no automatic backup here. Download a copy now and then and keep it in Files or iCloud.',
    restore_from_folder: 'Restore from a backup on this phone',
    restore_folder_empty: 'No weekly backups on the phone yet',
    restore_pick: 'Pick the backup to restore',
    restore_confirm: 'This replaces your current data with that backup. Continue?',
    backup_now_done: 'Saved a copy on the phone',
    students_count: 'Students', since: 'since', student_since: 'with you since {d}',
    pay_now: 'Collect', charge_lesson: 'Lesson', charge_month: 'Month',
    empty_home_sub: 'Once you add a student, this month\'s summary and late list show up here.',
    install_hint: 'Install on your home screen', install_sub: 'In Safari: Share → Add to Home Screen.',
    open_student: 'Student file', total: 'Total', remaining: 'Remaining',
    confirm_reset: 'Erase', restore_done: 'Data restored', restore_err: 'That file is not a valid backup',
    reminder_empty: 'Nothing to remind — the balance is settled',
    due_today: 'Due today', overdue_by: '{n} days over',
    sort: 'Sort', sort_late: 'Most overdue', sort_name: 'Name', sort_amount: 'Largest balance',
    lessons_this_month: 'Lessons this month', stat_lessons_month: 'Lessons this month'
  }
};

var LANGS = ['ar', 'en'];
var GRADES = {
  ar: ['كي جي 1','كي جي 2','الأول الابتدائي','الثاني الابتدائي','الثالث الابتدائي','الرابع الابتدائي','الخامس الابتدائي','السادس الابتدائي','الأول الإعدادي','الثاني الإعدادي','الثالث الإعدادي','الأول الثانوي','الثاني الثانوي','الثالث الثانوي','جامعي','أخرى'],
  en: ['KG 1','KG 2','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Prep 1','Prep 2','Prep 3','Sec 1','Sec 2','Sec 3','University','Other']
};
var SUBJECTS = {
  ar: ['رياضيات','لغة عربية','لغة إنجليزية','علوم','فيزياء','كيمياء','أحياء','دراسات اجتماعية','فرنساوي','ألماني','حاسب آلي','تأسيس'],
  en: ['Maths','Arabic','English','Science','Physics','Chemistry','Biology','Social studies','French','German','Computer','Foundation']
};

/* ---------- state ---------- */
var DB_KEY = 'hesabti.v1';
var S = null;            // data
var UI = { tab: 'home', studentId: null, q: '', filter: 'all', grade: '', sort: 'status',
           calKey: null, calSel: null, reportKey: null, seg: 'overview' };

function t(key, vars){
  var lang = (S && S.settings && S.settings.lang) || 'ar';
  var s = (STR[lang] && STR[lang][key]) || STR.ar[key] || key;
  if (vars) Object.keys(vars).forEach(function (k){ s = s.replace('{' + k + '}', vars[k]); });
  return s;
}
function lang(){ return (S && S.settings && S.settings.lang) || 'ar'; }

function uid(prefix){
  return (prefix || 'x') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

function defaultDB(){
  return {
    v: 1,
    createdAt: new Date().toISOString(),
    settings: { lang: 'ar', lateDays: 7, dueDay: 1, currency: 'ج.م', theme: 'auto', lastBackup: null },
    students: [], lessons: [], payments: []
  };
}

function loadDB(){
  try {
    var raw = localStorage.getItem(DB_KEY);
    if (!raw) return defaultDB();
    var d = JSON.parse(raw);
    if (!d || typeof d !== 'object') return defaultDB();
    d.settings = Object.assign(defaultDB().settings, d.settings || {});
    d.students = d.students || []; d.lessons = d.lessons || []; d.payments = d.payments || [];
    return d;
  } catch (e) { return defaultDB(); }
}

function saveDB(){
  var json = null;
  try { json = JSON.stringify(S); localStorage.setItem(DB_KEY, json); }
  catch (e) { toast('Storage full'); }
  /* Android keeps a private mirror so the weekly backup can run with the app closed */
  if (json && window.SegelAndroid && window.SegelAndroid.syncData) {
    try { window.SegelAndroid.syncData(json); } catch (e){}
  }
  if (typeof syncReminders === 'function') { try { syncReminders(); } catch (e){} }
}

/* ---------- small helpers ---------- */
function $(sel, root){ return (root || document).querySelector(sel); }
function $$(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function esc(s){
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c){
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}
function money(n){ return Core.fmtMoney(n) + ' ' + (S.settings.currency || 'ج.م'); }
function moneyBare(n){ return Core.fmtMoney(n); }
function todayStr(){ return Core.ymd(Core.today0()); }
function initials(name){
  var n = String(name || '?').trim();
  return n ? n.charAt(0) : '?';
}
function studentById(id){ return S.students.filter(function (s){ return s.id === id; })[0]; }
function ctx(){
  return { lessons: S.lessons, payments: S.payments, settings: S.settings, today: Core.today0() };
}
function statusClass(st){ return st === 'paid' ? 'g' : st === 'late' ? 'r' : 'a'; }
function statusLabel(st){ return st === 'paid' ? t('paid_status') : st === 'late' ? t('late_status') : t('due_status'); }
function statusPill(st){
  var cls = st === 'paid' ? 'g' : st === 'late' ? 'r' : 'a';
  return '<span class="pill ' + cls + '">' + statusLabel(st) + '</span>';
}

/* ---------- icons ---------- */
var I = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5v-6H10v6H4a1 1 0 0 1-1-1z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20v-1.5A3.5 3.5 0 0 0 12.5 15h-5A3.5 3.5 0 0 0 4 18.5V20"/><circle cx="10" cy="8" r="3.4"/><path d="M20 20v-1.4a3.4 3.4 0 0 0-2.6-3.3M15.6 5.2a3.4 3.4 0 0 1 0 6.4"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7"/><path d="M10.5 20a2 2 0 0 0 3 0"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15H4.4a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H11a1.7 1.7 0 0 0 1-1.5V4a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V11a1.7 1.7 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.6 1z"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.5-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.7-.8c.1-.2.1-.3 0-.5l-.7-1.7c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.2.3-.9 1-.9 2.3s.9 2.6 1 2.8a8.6 8.6 0 0 0 3.4 3c1.5.6 1.9.6 2.3.5.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 11l5 5 5-5M4 21h16"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17V5M7 9l5-5 5 5M4 21h16"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H5.5A2.5 2.5 0 0 0 3 5.5v7A2.5 2.5 0 0 0 5.5 15"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M3 9h18M16 14h2"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 17.5h16"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2.5 20h19z"/><path d="M12 9v5M12 17.2v.1"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M14.8 9.4A3 3 0 0 0 9.4 10c0 1.7 1.6 2 2.6 2s2.6.3 2.6 2a3 3 0 0 1-5.4 1"/></svg>',
  lang: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18"/></svg>',
  dots: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>'
};

/* ---------- toast ---------- */
var toastTimer = null;
function toast(msg){
  var el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function (){ el.classList.remove('on'); }, 2100);
}

/* ---------- sheet framework ---------- */
var sheetEl = null;
function openSheet(opts){
  closeSheet(true);
  var scrim = $('#scrim');
  sheetEl = document.createElement('div');
  sheetEl.className = 'sheet';
  sheetEl.innerHTML =
    '<div class="grip"></div>' +
    '<div class="sh-head"><h3>' + esc(opts.title || '') + '</h3>' +
      (opts.headExtra || '') +
      '<button class="iconbtn plain sm" data-sheet-close aria-label="' + esc(t('close')) + '">' + I.x + '</button>' +
    '</div>' +
    '<div class="body">' + (opts.body || '') + '</div>' +
    (opts.foot ? '<div class="foot">' + opts.foot + '</div>' : '');
  document.getElementById('sheet-root').appendChild(sheetEl);
  scrim.classList.add('on');
  /* Force a layout read so the start transform is committed, then open in the same
     frame. requestAnimationFrame can be throttled (background tab, low power), which
     used to leave the sheet parked off-screen with the app looking frozen. */
  void sheetEl.offsetHeight;
  sheetEl.classList.add('on');
  if (opts.onMount) opts.onMount(sheetEl);
  return sheetEl;
}
function closeSheet(instant){
  var scrim = $('#scrim');
  if (scrim) scrim.classList.remove('on');
  if (!sheetEl) return;
  var el = sheetEl; sheetEl = null;
  if (instant){ if (el.parentNode) el.parentNode.removeChild(el); return; }
  el.classList.remove('on');
  setTimeout(function (){ if (el.parentNode) el.parentNode.removeChild(el); }, 300);
}
function sheetBody(){ return sheetEl ? $('.body', sheetEl) : null; }

/* The app's own confirmation. window.confirm() does nothing inside an Android WebView
   (no dialog is shown and it returns false), which silently cancelled every delete. */
function askConfirm(opts){
  opts = opts || {};
  return new Promise(function (resolve){
    var answered = false;
    var el = openSheet({
      title: opts.title || '',
      body: '<div class="small" style="line-height:1.65;color:var(--ink-2)">' + esc(opts.body || '') + '</div>',
      foot: '<div class="actions2">' +
        '<button class="btn" data-act="cf-no">' + esc(opts.cancel || t('cancel')) + '</button>' +
        '<button class="btn ' + (opts.danger === false ? 'primary' : 'danger') + '" data-act="cf-yes">' + esc(opts.ok || t('del')) + '</button>' +
        '</div>'
    });
    function finish(v){
      if (answered) return;
      answered = true;
      closeSheet();
      resolve(v);
    }
    el.addEventListener('click', function (ev){
      var b = ev.target.closest('[data-act]');
      if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'cf-yes') finish(true);
      else if (a === 'cf-no') finish(false);
    });
  });
}

/* ---------- theme & language ---------- */
function applyChrome(){
  var l = lang();
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
  var th = S.settings.theme || 'auto';
  document.documentElement.setAttribute('data-theme', th);
  var th2 = document.getElementById('theme-style');
  if (!th2){ th2 = document.createElement('style'); th2.id = 'theme-style'; document.head.appendChild(th2); }
  // Same palette as the CSS media query, so "dark" looks the same whether it came from the
  // phone or from the setting. "light" pins the brand colours back to the navy/teal identity.
  th2.textContent = th === 'dark'
    ? ':root{--bg:#0A0C11;--bg-soft:#12151D;--card:#151922;--card-2:#1B2029;--ink:#F1F4FA;--ink-2:#C7CEDC;--muted:#8D97A9;--line:#242A36;--line-2:#1D222C;--brand:#7FB3FF;--brand-2:#4FD1E0;--brand-soft:#152342;--on-brand:#0A0C11;--green:#35C77E;--green-soft:#12301F;--amber:#F5B23C;--amber-soft:#2E2412;--red:#FF6B70;--red-soft:#321719;--shadow-s:0 1px 2px rgba(0,0,0,.4);--shadow-m:0 8px 24px rgba(0,0,0,.45);--shadow-l:0 24px 60px rgba(0,0,0,.6)}'
    : (th === 'light'
      ? ':root{--bg:#F3F4F8;--bg-soft:#EAECF2;--card:#FFF;--card-2:#F7F8FB;--ink:#0F131C;--ink-2:#394152;--muted:#737D91;--line:#E4E7EF;--line-2:#EEF0F5;--brand:#122A5C;--brand-2:#2AA9BE;--brand-soft:#E8EEF9;--on-brand:#fff;--green:#0FA95B;--green-soft:#E4F7EC;--amber:#E8930C;--amber-soft:#FDF0DC;--red:#E03E45;--red-soft:#FCE8E9;--shadow-s:0 1px 2px rgba(15,19,28,.05), 0 1px 1px rgba(15,19,28,.03);--shadow-m:0 6px 20px rgba(15,19,28,.07), 0 2px 6px rgba(15,19,28,.04);--shadow-l:0 24px 60px rgba(15,19,28,.18)}'
      : '');
  // the status-bar colour has to be read after the theme is applied, or it keeps the previous one
  var meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#0B1B3A');
}
/* ============================================================
   part 2: views
   ============================================================ */

function renderTopbar(){
  var bar = $('#topbar');
  var l = lang();
  var isStudent = UI.tab === 'student';
  var title = isStudent ? (studentById(UI.studentId) || {}).name || t('open_student') : t('app');
  var right = '';
  if (isStudent){
    right = '<button class="iconbtn plain" data-act="back" aria-label="back">' + I.back + '</button>';
  } else {
    right = '<img class="brandmark-img" src="icons/icon-192.png" alt="">';
  }
  var left = '';
  if (isStudent){
    left = '<button class="iconbtn plain" data-act="edit-student" aria-label="' + esc(t('edit')) + '">' + I.edit + '</button>';
  } else {
    left = '<button class="iconbtn plain" data-act="settings" aria-label="' + esc(t('settings')) + '">' + I.gear + '</button>';
  }
  bar.innerHTML = right + '<h1>' + esc(title) + '</h1><div class="spacer"></div>' + left;
  bar.classList.toggle('scrolled', window.scrollY > 4);
}

function renderTabbar(){
  var nav = $('#tabbar');
  var late = Core.lateList(S.students, ctx()).length;
  var items = [
    ['home', I.home, t('tab_home'), late ? '<span class="badge">' + late + '</span>' : ''],
    ['lessons', I.book, t('tab_lessons'), ''],
    ['students', I.users, t('tab_students'), ''],
    ['calendar', I.cal, t('tab_calendar'), ''],
    ['reports', I.chart, t('tab_reports'), '']
  ];
  nav.innerHTML = items.map(function (it){
    return '<button data-act="tab" data-tab="' + it[0] + '" class="' + (UI.tab === it[0] || (UI.tab === 'student' && it[0] === 'students') ? 'on' : '') + '">' +
      it[3] + it[1] + '<span>' + esc(it[2]) + '</span></button>';
  }).join('');
}

function renderView(){
  var v = $('#view');
  var html = '';
  if (UI.tab === 'home') html = viewHome();
  else if (UI.tab === 'lessons') html = viewLessons();
  else if (UI.tab === 'students') html = viewStudents();
  else if (UI.tab === 'student') html = viewStudent();
  else if (UI.tab === 'calendar') html = viewCalendar();
  else if (UI.tab === 'follow') html = viewFollow();
  else if (UI.tab === 'reports') html = viewReports();
  v.innerHTML = '<div class="fadein">' + html + '</div>' +
    '<div id="appfoot" dir="' + (lang() === 'en' ? 'ltr' : 'rtl') + '">' +
    esc(lang() === 'en' ? 'Pray for whoever made this, in this life and the next' : 'ادعي للي عمله بصلاح الدنيا والدين والآخرة') + '</div>';
  v.scrollTop = 0;
}


function renderAll(){ applyChrome(); renderTopbar(); renderView(); renderTabbar(); }

/* ---------- shared row ---------- */
function studentRow(lg){
  var s = lg.student;
  var st = lg.status;
  var sub = [s.grade, s.subject].filter(Boolean).join(' · ');
  var endHtml;
  if (st === 'paid'){
    endHtml = '<div class="amt"><b style="color:var(--green)">' + t('paid_status') + '</b><span>' +
      (lg.credit > 0 ? '+' + moneyBare(lg.credit) : (lg.lastPayment ? Core.dateLabelShort(lg.lastPayment.date, lang()) : '')) + '</span></div>';
  } else {
    var sub2 = st === 'late'
      ? '<span style="color:var(--red);font-weight:700">' + esc(lg.daysSinceDue === 1 ? t('days_late_one') : t('days_late', { n: lg.daysSinceDue })) + '</span>'
      : esc(t('due_status'));
    endHtml = '<div class="amt"><b>' + moneyBare(lg.outstanding) + '</b><span>' + sub2 + '</span></div>';
  }
  return '<div class="li" data-act="open-student" data-id="' + s.id + '">' +
    '<div class="av ' + statusClass(st) + '">' + esc(initials(s.name)) + '</div>' +
    '<div class="main"><div class="t">' + esc(s.name) +
      (st === 'late' ? ' <span class="dot r"></span>' : '') + '</div>' +
      '<div class="s">' + esc(sub || t('student')) + '</div></div>' +
    '<div class="end">' + endHtml +
      '<button class="paybtn" data-act="quick-pay" data-id="' + s.id + '" aria-label="' + esc(t('add_payment')) + '">' + I.plus + '</button>' +
    '</div></div>';
}

/* ---------- home ---------- */
function viewHome(){
  var c = ctx();
  var sum = Core.summarize(S.students, c);
  var late = sum.active.filter(function (r){ return r.status === 'late'; }).sort(function (a, b){ return b.daysSinceDue - a.daysSinceDue; });
  var l = lang();
  var now = Core.today0();
  var dayLine = Core.dayName(Core.ymd(now), l) + '، ' + Core.dateLabel(Core.ymd(now), l);
  var pct = sum.expectedThisMonth > 0 ? Math.min(100, Math.round(sum.collectedThisMonth / sum.expectedThisMonth * 100)) : 0;

  var out = '<div class="small muted" style="margin:6px 4px 12px">' + esc(dayLine) + '</div>';

  if (!sum.active.length){
    out += '<div class="card pad" style="text-align:center;padding:26px 18px">' +
      '<img src="icons/icon-192.png" alt="" style="width:76px;height:76px;border-radius:22px;margin:0 auto 14px;display:block;box-shadow:0 8px 20px rgba(11,27,58,.18)">' +
      '<h3 style="margin:0 0 6px;font-size:18px;font-weight:800">' + esc(t('no_students')) + '</h3>' +
      '<p class="small muted" style="margin:0 auto 16px;max-width:280px;line-height:1.55">' + esc(t('no_students_sub')) + '</p>' +
      '<button class="btn primary block" data-act="new-student">' + I.plus + esc(t('add_student')) + '</button></div>';
    return out;
  }

  out += todayCard();

  out += '<div class="hero" style="margin-top:12px">' +
    '<div class="lbl">' + I.wallet.replace('<svg', '<svg style="width:15px;height:15px"') + esc(t('collected_month')) + '</div>' +
    '<div class="big num">' + moneyBare(sum.collectedThisMonth) + '<small>' + esc(S.settings.currency) + '</small></div>' +
    '<div class="sub">' + esc(t('expected_month')) + ' ' + moneyBare(sum.expectedThisMonth) + ' ' + esc(S.settings.currency) +
      ' · ' + sum.active.length + ' ' + esc(t('students_n')) + '</div>' +
    '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
    '<div class="foot"><span>' + pct + '%</span><span>' + moneyBare(Math.max(0, sum.expectedThisMonth - sum.collectedThisMonth)) + ' ' + esc(t('remaining')) + '</span></div>' +
    '</div>';

  out += '<div class="grid3" style="margin-top:12px">' +
    '<div class="stat"><div class="k"><i class="dot b"></i>' + esc(t('stat_students')) + '</div><div class="v num">' + sum.counts.total + '</div></div>' +
    '<div class="stat green"><div class="k"><i class="dot g"></i>' + esc(t('stat_paid')) + '</div><div class="v num">' + sum.counts.paid + '</div></div>' +
    '<div class="stat red"><div class="k"><i class="dot r"></i>' + esc(t('stat_late')) + '</div><div class="v num">' + sum.counts.late + '</div></div>' +
    '</div>';

  out += '<div class="card pad" style="margin-top:12px;display:flex;align-items:center;gap:14px">' +
    '<div style="width:42px;height:42px;border-radius:14px;background:var(--amber-soft);color:var(--amber);display:grid;place-items:center;flex:none">' +
      I.coin.replace('<svg', '<svg style="width:20px;height:20px"') + '</div>' +
    '<div style="flex:1"><div class="small muted" style="font-weight:600">' + esc(t('outstanding')) + '</div>' +
      '<div class="num" style="font-size:22px;font-weight:800;letter-spacing:-.6px">' + moneyBare(sum.outstandingTotal) + ' <span style="font-size:13px;font-weight:700;color:var(--muted)">' + esc(S.settings.currency) + '</span></div></div>' +
    '<div class="pill ' + (sum.counts.due + sum.counts.late ? 'a' : 'g') + '">' + (sum.counts.due + sum.counts.late) + ' ' + esc(t('students_n')) + '</div>' +
    '</div>';

  out += '<div class="actions2" style="margin-top:12px">' +
    '<button class="btn tint" data-act="tab" data-tab="lessons">' + I.book + esc(t('tab_lessons')) + '</button>' +
    '<button class="btn green" data-act="new-payment">' + I.wallet + esc(t('add_payment')) + '</button>' +
    '</div>';

  out += '<div class="h-sec"><span>' + esc(t('late_section')) + '</span>' +
    (late.length ? '<span class="link" data-act="open-follow">' + esc(t('all')) + '</span>' : '') + '</div>';
  if (!late.length){
    out += '<div class="card pad" style="display:flex;gap:12px;align-items:center">' +
      '<div style="width:38px;height:38px;border-radius:12px;background:var(--green-soft);color:var(--green);display:grid;place-items:center;flex:none">' +
        I.check.replace('<svg', '<svg style="width:18px;height:18px"') + '</div>' +
      '<div><div style="font-weight:700;font-size:14.5px">' + esc(t('no_late')) + '</div>' +
      '<div class="tiny muted" style="margin-top:2px;line-height:1.4">' + esc(t('no_late_sub')) + '</div></div></div>';
  } else {
    out += '<div class="list">' + late.slice(0, 3).map(studentRow).join('') + '</div>';
  }

  var daysSince = S.settings.lastBackup ? Core.daysBetween(Core.parseYMD(S.settings.lastBackup), Core.today0()) : 999;
  if (daysSince >= 14 && S.payments.length + S.lessons.length > 0){
    out += '<div class="banner" style="margin-top:14px" data-act="open-reports">' + I.alert +
      '<span>' + esc(t('backup_reminder', { n: daysSince === 999 ? '30+' : daysSince })) + '</span></div>';
  }
  return out;
}

/* ---------- students ---------- */
function viewStudents(){
  var c = ctx();
  var sum = Core.summarize(S.students, c);
  var q = UI.q.trim().toLowerCase();
  var rows = sum.active.slice();

  if (q){
    rows = rows.filter(function (r){
      var s = r.student;
      return (s.name || '').toLowerCase().indexOf(q) >= 0 ||
        (s.phone || '').indexOf(q) >= 0 ||
        (s.subject || '').toLowerCase().indexOf(q) >= 0 ||
        (s.grade || '').toLowerCase().indexOf(q) >= 0;
    });
  }
  if (UI.grade) rows = rows.filter(function (r){ return r.student.grade === UI.grade; });
  if (UI.filter !== 'all') rows = rows.filter(function (r){ return r.status === UI.filter; });

  rows.sort(function (a, b){
    if (UI.sort === 'name') return (a.student.name || '').localeCompare(b.student.name || '', 'ar');
    if (UI.sort === 'amount') return b.outstanding - a.outstanding;
    var rank = { late: 0, due: 1, paid: 2 };
    return (rank[a.status] - rank[b.status]) || (b.daysSinceDue - a.daysSinceDue) || (a.student.name || '').localeCompare(b.student.name || '', 'ar');
  });

  var grades = [];
  sum.active.forEach(function (r){ if (r.student.grade && grades.indexOf(r.student.grade) < 0) grades.push(r.student.grade); });
  grades.sort();

  var out = '<div style="position:sticky;top:56px;z-index:20;padding:4px 0 10px;background:var(--bg)">' +
    '<div class="search">' + I.search +
      '<input id="q" type="search" inputmode="search" placeholder="' + esc(t('search_students')) + '" value="' + esc(UI.q) + '">' +
      (UI.q ? '<button class="clear" data-act="clear-q">' + I.x + '</button>' : '') +
    '</div>' +
    '<div class="chips" style="margin-top:10px">' +
      ['all', 'late', 'due', 'paid'].map(function (f){
        var n = f === 'all' ? sum.active.length : sum.counts[f];
        return '<button class="chip ' + (UI.filter === f ? 'on' : '') + '" data-act="filter" data-f="' + f + '">' +
          esc(t('filter_' + f)) + ' <span class="n">' + n + '</span></button>';
      }).join('') +
      '<button class="chip ' + (UI.grade ? 'on brand' : '') + '" data-act="grade-filter">' +
        esc(UI.grade || t('grade_filter')) + I.chev.replace('<svg', '<svg style="width:13px;height:13px"') + '</button>' +
      '<button class="chip" data-act="sort">' + esc(t('sort')) + ': ' + esc(t(UI.sort === 'status' ? 'sort_late' : UI.sort === 'name' ? 'sort_name' : 'sort_amount')) + '</button>' +
    '</div></div>';

  out += '<div id="sl">' + studentsListHtml() + '</div>';
  return out;
}

function studentsListHtml(){
  var c = ctx();
  var sum = Core.summarize(S.students, c);
  var q = UI.q.trim().toLowerCase();
  var rows = sum.active.slice();
  if (q){
    rows = rows.filter(function (r){
      var s = r.student;
      return (s.name || '').toLowerCase().indexOf(q) >= 0 ||
        (s.phone || '').indexOf(q) >= 0 ||
        (s.subject || '').toLowerCase().indexOf(q) >= 0 ||
        (s.grade || '').toLowerCase().indexOf(q) >= 0;
    });
  }
  if (UI.grade) rows = rows.filter(function (r){ return r.student.grade === UI.grade; });
  if (UI.filter !== 'all') rows = rows.filter(function (r){ return r.status === UI.filter; });
  rows.sort(function (a, b){
    if (UI.sort === 'name') return (a.student.name || '').localeCompare(b.student.name || '', 'ar');
    if (UI.sort === 'amount') return b.outstanding - a.outstanding;
    var rank = { late: 0, due: 1, paid: 2 };
    return (rank[a.status] - rank[b.status]) || (b.daysSinceDue - a.daysSinceDue) || (a.student.name || '').localeCompare(b.student.name || '', 'ar');
  });
  if (!sum.active.length){
    return '<div class="empty"><div class="ic">' + I.users + '</div><h3>' + esc(t('no_students')) + '</h3><p>' + esc(t('no_students_sub')) + '</p>' +
      '<button class="btn primary" style="margin-top:16px" data-act="new-student">' + I.plus + esc(t('add_student')) + '</button></div>';
  }
  if (!rows.length){
    return '<div class="empty"><div class="ic">' + I.search + '</div><h3>' + esc(t('no_results')) + '</h3><p>' + esc(t('no_results_sub')) + '</p></div>';
  }
  return '<div class="list">' + rows.map(studentRow).join('') + '</div>' +
    '<div style="height:14px"></div>' +
    '<button class="btn primary block" data-act="new-student">' + I.plus + esc(t('add_student')) + '</button>';
}

/* ---------- student page ---------- */
function viewStudent(){
  var s = studentById(UI.studentId);
  if (!s) return '<div class="empty"><h3>—</h3></div>';
  var c = ctx();
  var lg = Core.ledgerFor(s, c);
  lg.student = s;
  var l = lang();
  var modeLabel = s.mode === 'month' ? t('mode_month') : t('mode_lesson');
  var feeLabel = s.mode === 'month' ? t('f_fee_month') : t('f_fee');

  var out = '<div class="profile">' +
    '<div class="top">' +
      '<div class="av">' + esc(initials(s.name)) + '</div>' +
      '<div style="flex:1;min-width:0">' +
        '<h2>' + esc(s.name) + '</h2>' +
        '<div class="meta">' + esc([s.grade, s.subject].filter(Boolean).join(' · ') || '—') + '</div>' +
        '<div style="margin-top:6px">' + statusPill(lg.status) + '</div>' +
      '</div>' +
      (s.phone ? '<div style="display:flex;gap:7px">' +
        '<a class="iconbtn" href="tel:' + esc(s.phone) + '">' + I.phone + '</a>' +
        '<a class="iconbtn" href="' + waLink(s.phone, '') + '" target="_blank" rel="noopener">' + I.wa + '</a>' +
      '</div>' : '') +
    '</div>' +
    '<div class="kv">' +
      '<div><div class="k">' + esc(t('remaining')) + '</div><div class="v num" style="color:' + (lg.outstanding > 0 ? (lg.status === 'late' ? 'var(--red)' : 'var(--amber)') : 'var(--green)') + '">' + moneyBare(lg.outstanding) + '</div></div>' +
      '<div><div class="k">' + esc(t('total_paid')) + '</div><div class="v num">' + moneyBare(lg.paid) + '</div></div>' +
      '<div><div class="k">' + esc(feeLabel) + '</div><div class="v num">' + moneyBare(s.fee) + '</div></div>' +
      '<div><div class="k">' + esc(t('mode')) + '</div><div class="v" style="font-size:14px">' + esc(modeLabel) + '</div></div>' +
    '</div>' +
    (function (){
      var ls = studentLessonStats(s.id, Core.monthKeyOf(Core.today0()));
      return '<div class="grid3" style="margin-top:10px">' +
        '<div class="stat"><div class="k">' + esc(t('lessons_month')) + '</div><div class="v num" style="font-size:19px">' + ls.month + '</div></div>' +
        '<div class="stat"><div class="k">' + esc(t('lessons_total')) + '</div><div class="v num" style="font-size:19px">' + ls.total + '</div></div>' +
        '<div class="stat ' + (ls.missed ? 'red' : '') + '"><div class="k">' + esc(t('missed')) + '</div><div class="v num" style="font-size:19px">' + ls.missed + '</div></div>' +
        '</div>';
    })() +
    (lg.status === 'late' ? '<div class="banner" style="margin-top:12px;background:var(--red-soft);color:var(--red)">' + I.alert +
      '<span>' + esc(lg.daysSinceDue === 1 ? t('days_late_one') : t('days_late', { n: lg.daysSinceDue })) +
      ' · ' + esc(t('since_due', { d: Core.dateLabelShort(Core.ymd(lg.firstUnpaid.date), l) })) + '</span></div>' : '') +
    '</div>';

  out += '<div class="actions2" style="margin-top:12px">' +
    '<button class="btn tint" data-act="lesson-for" data-id="' + s.id + '">' + I.book + esc(t('add_lesson')) + '</button>' +
    '<button class="btn green" data-act="pay-for" data-id="' + s.id + '">' + I.wallet + esc(t('add_payment')) + '</button>' +
    '</div>';
  out += '<div class="actions2" style="margin-top:8px">' +
    '<button class="btn" data-act="remind" data-id="' + s.id + '">' + I.copy + esc(t('remind')) + '</button>' +
    '<button class="btn" data-act="edit-student" data-id="' + s.id + '">' + I.edit + esc(t('edit')) + '</button>' +
    '</div>';

  out += '<div class="seg" style="margin-top:16px">' +
    ['overview', 'lessons', 'payments', 'eval'].map(function (k){
      return '<button data-act="seg" data-seg="' + k + '" class="' + (UI.seg === k ? 'on' : '') + '">' + esc(t(k)) + '</button>';
    }).join('') + '</div>';

  if (UI.seg === 'overview'){
    out += scheduleCard(s);
    out += '<div class="h-sec"><span>' + esc(t('due_dates')) + '</span><span class="tiny muted">' + esc(t('late_days')) + ': ' + lg.graceDays + '</span></div>';
    if (!lg.charges.length){
      out += '<div class="card pad small muted center">' + esc(s.mode === 'month' ? t('no_data') : t('no_lessons')) + '</div>';
    } else {
      var chs = lg.charges.slice().reverse();
      out += '<div class="card pad"><div class="tl">' + chs.map(function (ch){
        var paid = ch.open <= 0.005;
        var cls = paid ? 'g' : (lg.firstUnpaid && ch.id === lg.firstUnpaid.id && lg.status === 'late' ? 'r' : 'a');
        var label = ch.kind === 'month' ? Core.monthLabel(ch.key, l) : Core.dateLabel(Core.ymd(ch.date), l);
        return '<div class="item ' + cls + '">' +
          '<div class="m"><div class="t">' + esc(label) + '</div>' +
          '<div class="s">' + esc(ch.kind === 'month' ? t('charge_month') : t('charge_lesson')) +
            (paid ? ' · ' + esc(t('paid_on')) : '') + '</div></div>' +
          '<div class="v num" style="color:' + (paid ? 'var(--green)' : 'var(--ink)') + '">' + moneyBare(ch.amount) + '</div>' +
          (s.mode === 'month' && !paid ? '<button class="iconbtn plain sm" data-act="waive" data-id="' + s.id + '" data-key="' + ch.key + '">' + I.dots + '</button>' : '') +
          '</div>';
      }).join('') + '</div></div>';
    }
    if (s.notes){
      out += '<div class="card pad" style="margin-top:12px"><div class="tiny muted" style="font-weight:700;margin-bottom:4px">' + esc(t('f_notes')) + '</div><div class="small">' + esc(s.notes) + '</div></div>';
    }
    out += '<div class="actions2" style="margin-top:14px">' +
      '<button class="btn" data-act="archive" data-id="' + s.id + '">' + esc(s.archived ? t('unarchive') : t('archive')) + '</button>' +
      '<button class="btn danger" data-act="del-student" data-id="' + s.id + '">' + I.trash + esc(t('del')) + '</button>' +
      '</div>';
  }

  if (UI.seg === 'lessons'){
    var ls = S.lessons.filter(function (x){ return x.studentId === s.id; }).sort(function (a, b){ return b.date.localeCompare(a.date); });
    out += '<div class="h-sec"><span>' + esc(t('lessons')) + '</span><span class="tiny muted">' + ls.length + '</span></div>';
    if (!ls.length){
      out += '<div class="card pad small muted center">' + esc(t('no_lessons')) + '</div>';
    } else {
      out += '<div class="list">' + ls.map(function (x){
        var amt = x.status === 'attended' ? ((x.amount === 0 || x.amount) ? Number(x.amount) : s.fee) : 0;
        return '<div class="li">' +
          '<div class="av ' + (x.status === 'attended' ? 'b' : '') + '" style="border-radius:12px">' + (x.status === 'attended' ? I.check.replace('<svg', '<svg style="width:17px;height:17px"') : I.x.replace('<svg', '<svg style="width:15px;height:15px"')) + '</div>' +
          '<div class="main"><div class="t" style="font-size:14.5px">' + esc(Core.dateLabel(x.date, l)) + '</div>' +
            '<div class="s">' + esc(x.status === 'attended' ? t('attended') : t('cancelled')) + ' · ' + esc(Core.dayName(x.date, l)) + '</div></div>' +
          '<div class="end">' +
            (x.status === 'attended'
              ? (x.eval && x.eval.rating
                  ? '<button class="iconbtn plain sm" data-act="edit-eval" data-id="' + x.id + '" style="color:var(--amber)">' + starsHtml(x.eval.rating, 11) + '</button>'
                  : '<button class="btn xs" style="background:var(--bg-soft);color:var(--muted);border:0" data-act="edit-eval" data-id="' + x.id + '">' + esc(t('eval')) + '</button>')
              : '') +
            '<div class="amt"><b style="font-size:14px;' + (x.status === 'attended' ? '' : 'color:var(--muted);text-decoration:line-through') + '">' + moneyBare(amt) + '</b></div>' +
          '<button class="iconbtn plain sm" data-act="del-lesson" data-id="' + x.id + '">' + I.trash + '</button></div></div>';
      }).join('') + '</div>';
    }
    out += '<button class="btn tint block" style="margin-top:12px" data-act="lesson-for" data-id="' + s.id + '">' + I.plus + esc(t('add_lesson')) + '</button>';
  }

  if (UI.seg === 'eval'){
    out += evalSection(s);
    out += '<button class="btn tint block" style="margin-top:12px" data-act="month-report" data-id="' + s.id + '">' + I.chart + esc(t('month_report')) + '</button>';
  }

  if (UI.seg === 'payments'){
    var ps = lg.payments.slice().reverse();
    out += '<div class="h-sec"><span>' + esc(t('payments')) + '</span><span class="tiny muted">' + esc(t('total_paid')) + ': ' + moneyBare(lg.paid) + '</span></div>';
    if (!ps.length){
      out += '<div class="card pad small muted center">' + esc(t('no_payments')) + '</div>';
    } else {
      out += '<div class="list">' + ps.map(function (p){
        return '<div class="li">' +
          '<div class="av g" style="border-radius:12px">' + I.coin.replace('<svg', '<svg style="width:17px;height:17px"') + '</div>' +
          '<div class="main"><div class="t" style="font-size:14.5px">' + esc(Core.dateLabel(p.date, l)) + '</div>' +
            '<div class="s">' + esc(p.note || t('paid_on')) + '</div></div>' +
          '<div class="end"><div class="amt"><b style="color:var(--green)">' + moneyBare(p.amount) + '</b></div>' +
          '<button class="iconbtn plain sm" data-act="del-payment" data-id="' + p.id + '">' + I.trash + '</button></div></div>';
      }).join('') + '</div>';
    }
    out += '<button class="btn green block" style="margin-top:12px" data-act="pay-for" data-id="' + s.id + '">' + I.plus + esc(t('add_payment')) + '</button>';
  }
  return out;
}

/* ---------- calendar ---------- */
function viewCalendar(){
  var l = lang();
  var now = Core.today0();
  if (!UI.calKey) UI.calKey = Core.monthKeyOf(now);
  var p = Core.parseMonthKey(UI.calKey);
  var ev = Core.calendarEvents(S.students, ctx(), UI.calKey);
  var first = new Date(p.y, p.m, 1);
  var startIdx = (first.getDay() + 1) % 7; // Saturday-first week
  var dim = Core.daysInMonth(p.y, p.m);
  var days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  var daysEn = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  var wd = l === 'en' ? daysEn : days;

  var cells = '';
  for (var i = 0; i < startIdx; i++) cells += '<div class="d out"></div>';
  for (var d = 1; d <= dim; d++){
    var ds = p.y + '-' + Core.pad(p.m + 1) + '-' + Core.pad(d);
    var list = ev[ds] || [];
    var hasLate = list.some(function (e){ return e.state === 'late'; });
    var hasDue = list.some(function (e){ return e.state === 'due'; });
    var hasPaid = list.some(function (e){ return e.state === 'paid'; });
    var hasStart = list.some(function (e){ return e.state === 'start'; });
    var dots = '<div class="dots">' +
      (hasLate ? '<i style="background:var(--red)"></i>' : '') +
      (hasDue ? '<i style="background:var(--amber)"></i>' : '') +
      (hasPaid ? '<i style="background:var(--green)"></i>' : '') +
      (hasStart ? '<i style="background:var(--brand)"></i>' : '') + '</div>';
    var cls = 'd' + (Core.ymd(now) === ds ? ' today' : '') + (UI.calSel === ds ? ' sel' : '');
    cells += '<div class="' + cls + '" data-act="cal-day" data-date="' + ds + '">' + d + dots + '</div>';
  }

  var out = '<div class="cal"><div class="head">' +
    '<button class="iconbtn plain sm" data-act="cal-prev">' + arrow('prev') + '</button>' +
    '<b>' + esc(Core.monthLabel(UI.calKey, l)) + '</b>' +
    '<button class="iconbtn plain sm" data-act="cal-next">' + arrow('next') + '</button>' +
    '</div><div class="grid">' +
    wd.map(function (x){ return '<div class="wd">' + esc(x) + '</div>'; }).join('') +
    cells + '</div>' +
    '<div class="legend"><span><i class="dot a"></i>' + esc(t('legend_due')) + '</span><span><i class="dot g"></i>' + esc(t('legend_paid')) + '</span><span><i class="dot r"></i>' + esc(t('legend_late')) + '</span><span><i class="dot b"></i>' + esc(t('legend_start')) + '</span></div>' +
    '</div>';

  var sel = UI.calSel;
  if (!sel) sel = Core.ymd(now);
  var dayEvents = (ev[sel] || []);
  out += '<div class="h-sec"><span>' + esc(Core.dayName(sel, l)) + ' · ' + esc(Core.dateLabel(sel, l)) + '</span></div>';
  if (!dayEvents.length){
    out += '<div class="card pad small muted center">' + esc(t('nothing_day')) + '</div>';
  } else {
    out += '<div class="list">' + dayEvents.map(function (e){
      var s = studentById(e.studentId) || { name: e.name };
      var isStart = e.kind === 'start';
      var cls = isStart ? '' : e.state === 'late' ? 'r' : e.state === 'paid' ? 'g' : 'a';
      var lab = isStart ? t('start_day') : e.kind === 'payment' ? t('paid_on')
        : e.state === 'paid' ? t('paid_status') : e.state === 'late' ? t('legend_late') : t('due_now');
      return '<div class="li" data-act="open-student" data-id="' + e.studentId + '">' +
        '<div class="av ' + cls + '">' + esc(initials(s.name)) + '</div>' +
        '<div class="main"><div class="t" style="font-size:15px">' + esc(s.name) + '</div>' +
        '<div class="s">' + esc(lab) + (e.kind === 'charge' ? ' · ' + esc(e.chargeKind === 'month' ? t('charge_month') : t('charge_lesson')) : '') + '</div></div>' +
        (isStart ? '<div class="end"><div class="amt muted">—</div></div>'
                 : '<div class="end"><div class="amt"><b>' + moneyBare(e.amount) + '</b></div></div>') + '</div>';
    }).join('') + '</div>';
  }
  return out;
}

/* ---------- follow-up ---------- */
function viewFollow(){
  var l = lang();
  var rows = Core.lateList(S.students, ctx());
  var sum = Core.summarize(S.students, ctx());
  var total = rows.reduce(function (a, r){ return a + r.outstanding; }, 0);

  var out = '<div class="card pad" style="display:flex;gap:14px;align-items:center;background:linear-gradient(140deg,#E5484D,#C9333A);color:#fff;border:0;box-shadow:0 14px 30px rgba(229,72,77,.28)">' +
    '<div style="flex:1"><div style="font-size:13px;opacity:.9;font-weight:600">' + esc(t('late_section')) + '</div>' +
    '<div class="num" style="font-size:32px;font-weight:800;letter-spacing:-1px">' + rows.length + '</div>' +
    '<div style="font-size:12px;opacity:.9">' + esc(t('students_n')) + ' · ' + moneyBare(total) + ' ' + esc(S.settings.currency) + '</div></div>' +
    '<div style="width:52px;height:52px;border-radius:18px;background:rgba(255,255,255,.18);display:grid;place-items:center">' +
      I.alert.replace('<svg', '<svg style="width:26px;height:26px"') + '</div></div>';

  if (!rows.length){
    out += '<div class="empty"><div class="ic">' + I.check + '</div><h3>' + esc(t('no_late')) + '</h3><p>' + esc(t('no_late_sub')) + '</p></div>';
    return out;
  }
  out += '<div class="h-sec"><span>' + esc(t('sort_late')) + '</span><span class="tiny muted">' + esc(t('late_days')) + ': ' + (S.settings.lateDays || 0) + '</span></div>';
  out += '<div class="list">' + rows.map(function (r){
    var s = r.student;
    return '<div class="li" data-act="open-student" data-id="' + s.id + '">' +
      '<div class="av r">' + esc(initials(s.name)) + '</div>' +
      '<div class="main"><div class="t">' + esc(s.name) + '</div>' +
        '<div class="s" style="color:var(--red);font-weight:700">' + esc(r.daysSinceDue === 1 ? t('days_late_one') : t('days_late', { n: r.daysSinceDue })) +
        ' · ' + esc(Core.dateLabelShort(Core.ymd(r.firstUnpaid.date), l)) + '</div></div>' +
      '<div class="end"><div class="amt"><b>' + moneyBare(r.outstanding) + '</b></div>' +
        '<button class="btn xs" style="background:var(--brand-soft);color:var(--brand);border:0" data-act="remind" data-id="' + s.id + '">' + esc(t('remind')) + '</button>' +
        '<button class="paybtn" data-act="quick-pay" data-id="' + s.id + '">' + I.plus + '</button>' +
      '</div></div>';
  }).join('') + '</div>';
  return out;
}

/* ---------- reports ---------- */
function viewReports(){
  var l = lang();
  var now = Core.today0();
  if (!UI.reportKey) UI.reportKey = Core.monthKeyOf(now);
  var rep = Core.monthlyReport(S.students, ctx(), UI.reportKey);
  var totals = rep.totals;
  var isCurrent = UI.reportKey === Core.monthKeyOf(now);
  var pct = totals.expected > 0 ? Math.min(100, Math.round(totals.paidInMonth / totals.expected * 100)) : 0;
  var lateCount = rep.rows.filter(function (r){ return r.status === 'late'; }).length;

  var out = '';

  /* month switcher */
  out += '<div class="card pad rep-month">' +
    '<button class="iconbtn plain sm" data-act="rep-prev" aria-label="prev">' + arrow('prev') + '</button>' +
    '<div class="rm-mid"><div class="tiny muted" style="font-weight:700">' + esc(t('month')) + '</div>' +
    '<div class="rm-label">' + esc(Core.monthLabel(UI.reportKey, l)) + '</div>' +
    (isCurrent ? '<div class="rm-chip">' + esc(t('rep_this_month')) + '</div>' : '') + '</div>' +
    '<button class="iconbtn plain sm" data-act="rep-next" aria-label="next">' + arrow('next') + '</button>' +
    '</div>';

  if (!rep.rows.length){
    /* friendly empty month */
    out += '<div class="rep-empty">' +
      '<img src="icons/icon-192.png" alt="">' +
      '<h3>' + esc(t('rep_empty_title')) + '</h3>' +
      '<p>' + esc(t('rep_empty_sub')) + '</p>' +
      '<button class="btn primary block" data-act="new-student">' + I.plus + esc(t('add_student')) + '</button>' +
      '<button class="btn block" style="margin-top:8px" data-act="tab" data-tab="lessons">' + I.book + esc(t('tab_lessons')) + '</button>' +
      '</div>';
  } else {
    /* money summary */
    out += '<div class="rep-hero">' +
      '<div class="rh-top"><span class="rh-k">' + esc(t('report_paid')) + '</span>' +
      '<span class="rh-chip">' + esc(Core.monthLabel(UI.reportKey, l)) + '</span></div>' +
      '<div class="rh-big"><b>' + moneyBare(totals.paidInMonth) + '</b><span>' + esc(S.settings.currency || 'ج.م') + '</span></div>' +
      '<div class="rh-sub">' + esc(t('rep_expected_of', { n: moneyBare(totals.expected) + ' ' + (S.settings.currency || 'ج.م') })) + '</div>' +
      '<div class="rh-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="rh-foot"><span>' + esc(t('rep_remaining_amt', { n: moneyBare(totals.outstanding) + ' ' + (S.settings.currency || 'ج.م') })) + '</span><span>' + pct + '%</span></div>' +
      '</div>';

    /* month stats */
    out += '<div class="grid3" style="margin-top:12px">' +
      '<div class="stat"><div class="k">' + esc(t('report_lessons')) + '</div><div class="v num">' + totals.lessons + '</div></div>' +
      '<div class="stat"><div class="k">' + esc(t('students_count')) + '</div><div class="v num">' + rep.rows.length + '</div></div>' +
      '<div class="stat' + (lateCount ? ' red' : '') + '"><div class="k">' + esc(t('late_section')) + '</div><div class="v num">' + lateCount + '</div></div>' +
      '</div>';

    /* per-student month lines */
    out += '<div class="h-sec"><span>' + esc(t('students_count')) + '</span></div>';
    out += '<div class="list">' + rep.rows.map(function (r){
      var s = r.student;
      var parts = [];
      if (r.lessons) parts.push(r.lessons + ' ' + t('report_lessons'));
      parts.push(t('report_paid') + ' ' + moneyBare(r.paidInMonth));
      return '<div class="li rep-li" data-act="open-student" data-id="' + s.id + '">' +
        '<div class="av ' + statusClass(r.status) + '">' + esc(initials(s.name)) + '</div>' +
        '<div class="main"><div class="t" style="font-size:15px">' + esc(s.name) + '</div>' +
        '<div class="s">' + esc(parts.join(' · ')) + '</div></div>' +
        '<div class="end rep-end"><div class="amt"><b>' + moneyBare(r.expected) + '</b><span>' + esc(t('report_expected')) + '</span></div>' +
        statusPill(r.status) + '</div></div>';
    }).join('') + '</div>';
    out += '<button class="btn block" style="margin-top:12px" data-act="export-csv">' + I.download + esc(t('export_csv')) + '</button>';
  }

  /* backup */
  out += '<div class="h-sec"><span>' + esc(t('backup')) + '</span></div>';
  out += '<div class="card pad">' +
    '<div class="small muted" style="line-height:1.55">' + esc(t('backup_sub')) + '</div>' +
    '<div class="tiny muted" style="margin-top:8px">' +
      esc(S.settings.lastBackup ? t('last_backup', { d: Core.dateLabel(S.settings.lastBackup, l) }) : t('never_backup')) + '</div>' +
    '<button class="btn primary block" style="margin-top:12px" data-act="export-json">' + I.download + esc(t('export_json')) + '</button>' +
    '<button class="btn block" style="margin-top:8px" data-act="import-json">' + I.upload + esc(t('import_json')) + '</button>' +
    (isAndroidApp()
      ? '<button class="btn block" style="margin-top:8px" data-act="restore-folder">' + I.book + esc(t('restore_from_folder')) + '</button>' +
        '<div class="wk-note"><div class="wk-t">' + esc(t('backup_weekly')) + '</div><div class="tiny muted" style="line-height:1.55;margin-top:3px">' + esc(t('backup_weekly_android')) + '</div></div>'
      : (isIOS() ? '<div class="wk-note"><div class="wk-t">' + esc(t('backup_weekly')) + '</div><div class="tiny muted" style="line-height:1.55;margin-top:3px">' + esc(t('backup_weekly_ios')) + '</div></div>' : '')) +
    '</div>';

  out += '<div class="card pad" style="margin-top:12px">' +
    '<div class="row-between"><div class="strong small">' + esc(t('install_hint')) + '</div></div>' +
    '<div class="tiny muted" style="margin-top:5px;line-height:1.55">' + esc(t('install_sub')) + '</div></div>';
  return out;
}

function isAndroidApp(){ return !!(window.SegelAndroid); }
function isIOS(){
  var ua = navigator.userAgent || '';
  var iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  return iOS;
}

/* ---------- helpers used by views ---------- */
function arrow(kind){
  // kind: 'prev' | 'next' — mirrored for RTL
  var rtl = lang() !== 'en';
  var pointsRight = (kind === 'prev') === rtl;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    (pointsRight ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6') + '"/></svg>';
}

/* Phone numbers: digits only, no leading 00, a leading 0 becomes Egypt's 20. */
function normPhone(phone){
  var p = String(phone == null ? '' : phone).replace(/[^0-9]/g, '');
  if (p.indexOf('00') === 0) p = p.slice(2);
  if (p.charAt(0) === '0') p = '20' + p.slice(1);
  return p;
}
function waLink(phone, text){
  var p = normPhone(phone);
  return 'https://wa.me/' + p + (text ? '?text=' + encodeURIComponent(text) : '');
}
/* Inside the Android app the WebView must never load wa.me itself: hand the number to the
   native side, which opens WhatsApp. Returns true when the native side took it. */
function waOpen(phone, text){
  var A = window.SegelAndroid;
  if (!A || typeof A.openWhatsApp !== 'function') return false;
  try { A.openWhatsApp(normPhone(phone), text == null ? '' : String(text)); return true; }
  catch (e){ return false; }
}
/* Any link that leaves the app goes through here. Android hands it to the native side;
   a browser or the iPhone PWA just opens it in a new tab. */
function openExternal(url){
  var A = window.SegelAndroid;
  if (A && typeof A.openUrl === 'function'){
    try { A.openUrl(String(url)); return true; } catch (e){ }
  }
  return false;
}
/* ============================================================
   part 3: actions, forms, export, routing, boot
   ============================================================ */

/* ---------- form helpers ---------- */
function field(label, inner, hint){
  return '<div class="field"><label>' + esc(label) + '</label>' + inner +
    (hint ? '<div class="hint">' + esc(hint) + '</div>' : '') + '</div>';
}
function gradeOptions(sel){
  var gs = GRADES[lang()];
  return gs.map(function (g){ return '<option value="' + esc(g) + '"' + (g === sel ? ' selected' : '') + '>' + esc(g) + '</option>'; }).join('');
}
function subjectChips(sel){
  return '<div class="chipwrap" style="margin-top:8px">' + SUBJECTS[lang()].map(function (s){
    return '<button type="button" class="chip ' + (s === sel ? 'on' : '') + '" data-act="pick-subject" data-v="' + esc(s) + '">' + esc(s) + '</button>';
  }).join('') + '</div>';
}

/* ---------- student form ---------- */
function studentSheet(id){
  var s = id ? studentById(id) : null;
  var isNew = !s;
  var d = s || { name: '', phone: '', grade: GRADES[lang()][0], subject: '', mode: 'lesson', fee: '', startDate: todayStr(), dueDay: S.settings.dueDay, notes: '' };

  var body =
    field(t('f_name'), '<input class="input" id="f-name" value="' + esc(d.name) + '" placeholder="' + esc(t('f_name_ph')) + '" autocomplete="off">') +
    field(t('f_phone'), '<input class="input" id="f-phone" value="' + esc(d.phone) + '" placeholder="' + esc(t('f_phone_ph')) + '" inputmode="tel" autocomplete="off">') +
    field(t('f_grade'), '<select class="input" id="f-grade">' + gradeOptions(d.grade) + '</select>') +
    field(t('f_subject'), '<input class="input" id="f-subject" value="' + esc(d.subject) + '" placeholder="' + esc(t('f_subject_ph')) + '" autocomplete="off">' + subjectChips(d.subject)) +
    field(t('f_mode'), '<div class="seg-input" id="f-mode">' +
      '<button type="button" data-mode="lesson" class="' + (d.mode !== 'month' ? 'on' : '') + '">' + esc(t('mode_lesson')) + '</button>' +
      '<button type="button" data-mode="month" class="' + (d.mode === 'month' ? 'on' : '') + '">' + esc(t('mode_month')) + '</button>' +
      '</div>') +
    '<div class="field"><label id="f-fee-label">' + esc(d.mode === 'month' ? t('f_fee_month') : t('f_fee')) + '</label>' +
      '<div class="amount-input"><input class="input num" id="f-fee" inputmode="decimal" value="' + esc(d.fee) + '" placeholder="0"><span class="cur">' + esc(S.settings.currency) + '</span></div></div>' +
    '<div class="field-2">' +
      field(t('f_start'), '<input class="input" id="f-start" type="date" value="' + esc(d.startDate || todayStr()) + '">') +
      '<div class="field" id="f-due-wrap" style="' + (d.mode === 'month' ? '' : 'display:none') + '"><label>' + esc(t('f_due_day')) + '</label>' +
        '<input class="input num" id="f-due" inputmode="numeric" value="' + esc(d.dueDay || S.settings.dueDay || 1) + '"></div>' +
    '</div>' +
    field(t('f_notes'), '<textarea class="input" id="f-notes" placeholder="' + esc(t('f_notes_ph')) + '">' + esc(d.notes || '') + '</textarea>');

  var el = openSheet({
    title: isNew ? t('new_student') : t('edit_student'),
    body: body,
    foot: '<button class="btn primary block" data-act="save-student" data-id="' + (id || '') + '">' + esc(t('save')) + '</button>'
  });

  var modeWrap = $('#f-mode', el);
  modeWrap.addEventListener('click', function (ev){
    var b = ev.target.closest('[data-mode]');
    if (!b) return;
    $$('#f-mode button', el).forEach(function (x){ x.classList.toggle('on', x === b); });
    var mode = b.getAttribute('data-mode');
    $('#f-fee-label', el).textContent = mode === 'month' ? t('f_fee_month') : t('f_fee');
    $('#f-due-wrap', el).style.display = mode === 'month' ? '' : 'none';
  });

  var subj = $('#f-subject', el);
  el.addEventListener('click', function (ev){
    var b = ev.target.closest('[data-act="pick-subject"]');
    if (!b) return;
    subj.value = b.getAttribute('data-v');
    $$('[data-act="pick-subject"]', el).forEach(function (x){ x.classList.toggle('on', x === b); });
  });

  setTimeout(function (){ if (isNew) $('#f-name', el).focus(); }, 320);
}

function saveStudent(id){
  var el = sheetEl;
  var name = $('#f-name', el).value.trim();
  var phone = $('#f-phone', el).value.trim();
  var grade = $('#f-grade', el).value;
  var subject = $('#f-subject', el).value.trim();
  var modeBtn = $('#f-mode button.on', el);
  var mode = modeBtn ? modeBtn.getAttribute('data-mode') : 'lesson';
  var fee = parseFloat(String($('#f-fee', el).value).replace(/[^0-9.]/g, ''));
  var startDate = $('#f-start', el).value || todayStr();
  var dueDay = parseInt($('#f-due', el).value, 10);
  var notes = $('#f-notes', el).value.trim();

  if (!name){ $('#f-name', el).classList.add('err'); toast(t('err_name')); return; }
  if (!(fee >= 0) || isNaN(fee)){ $('#f-fee', el).classList.add('err'); toast(t('err_fee')); return; }
  if (!(dueDay >= 1 && dueDay <= 28)) dueDay = S.settings.dueDay || 1;

  if (id){
    var s = studentById(id);
    Object.assign(s, { name: name, phone: phone, grade: grade, subject: subject, mode: mode, fee: fee, startDate: startDate, dueDay: dueDay, notes: notes });
  } else {
    S.students.push({
      id: uid('st'), name: name, phone: phone, grade: grade, subject: subject, mode: mode, fee: fee,
      startDate: startDate, dueDay: dueDay, notes: notes, createdAt: new Date().toISOString(), waivedMonths: [], archived: false
    });
  }
  saveDB();
  closeSheet();
  toast(t('saved'));
  renderAll();
}

/* ---------- lesson form ---------- */
function lessonSheet(studentId){
  var active = S.students.filter(function (s){ return !s.archived; });
  if (!active.length){ toast(t('no_students')); return; }
  var sid = studentId || (UI.studentId && studentById(UI.studentId) ? UI.studentId : active[0].id);
  var st = studentById(sid) || active[0];

  var opts = active.map(function (s){
    return '<option value="' + s.id + '"' + (s.id === st.id ? ' selected' : '') + '>' + esc(s.name) + (s.grade ? ' — ' + esc(s.grade) : '') + '</option>';
  }).join('');

  var body =
    field(t('students_count'), '<select class="input" id="l-student">' + opts + '</select>') +
    field(t('f_date'), '<input class="input" id="l-date" type="date" value="' + todayStr() + '">') +
    field(t('f_status'), '<div class="seg-input" id="l-status">' +
      '<button type="button" data-st="attended" class="on">' + esc(t('attended')) + '</button>' +
      '<button type="button" data-st="cancelled">' + esc(t('cancelled')) + '</button>' +
      '</div>') +
    field(t('f_amount') + ' (' + esc(S.settings.currency) + ')',
      '<div class="amount-input"><input class="input num" id="l-amount" inputmode="decimal" value="' + esc(st.fee) + '"></div>',
      st.mode === 'month' ? (lang() === 'en' ? 'Monthly student: lessons are for the record and are not charged separately.' : 'الطالب ده بالشهر، فالحصة بتتسجّل للسجل بس ومش بتتحسب لوحدها.') : '');

  var el = openSheet({
    title: t('new_lesson'), body: body,
    foot: '<button class="btn primary block" data-act="save-lesson">' + esc(t('save')) + '</button>'
  });

  $('#l-status', el).addEventListener('click', function (ev){
    var b = ev.target.closest('[data-st]'); if (!b) return;
    $$('#l-status button', el).forEach(function (x){ x.classList.toggle('on', x === b); });
  });
  $('#l-student', el).addEventListener('change', function (){
    var s = studentById($('#l-student', el).value);
    if (s) $('#l-amount', el).value = s.fee;
  });
}

function saveLesson(){
  var el = sheetEl;
  var sid = $('#l-student', el).value;
  var date = $('#l-date', el).value || todayStr();
  var stBtn = $('#l-status button.on', el);
  var status = stBtn ? stBtn.getAttribute('data-st') : 'attended';
  var amount = parseFloat(String($('#l-amount', el).value).replace(/[^0-9.]/g, ''));
  var s = studentById(sid);
  if (!s) return;
  var rec = { id: uid('ls'), studentId: sid, date: date, status: status, createdAt: new Date().toISOString() };
  if (!isNaN(amount) && amount >= 0 && amount !== s.fee) rec.amount = amount;
  S.lessons.push(rec);
  saveDB(); closeSheet(); toast(t('saved')); renderAll();
}

/* ---------- payment form ---------- */
function paymentSheet(studentId, prefill){
  var active = S.students.filter(function (s){ return !s.archived; });
  if (!active.length){ toast(t('no_students')); return; }
  var sid = studentId || (UI.studentId && studentById(UI.studentId) ? UI.studentId : active[0].id);
  var st = studentById(sid) || active[0];
  var lg = Core.ledgerFor(st, ctx());
  var amount = prefill != null ? prefill : (lg.outstanding > 0 ? lg.outstanding : st.fee);

  var opts = active.map(function (s){
    return '<option value="' + s.id + '"' + (s.id === st.id ? ' selected' : '') + '>' + esc(s.name) + '</option>';
  }).join('');

  var body =
    field(t('students_count'), '<select class="input" id="p-student">' + opts + '</select>') +
    '<div class="field"><label>' + esc(t('f_amount')) + '</label>' +
      '<div class="amount-input"><input class="input num" id="p-amount" inputmode="decimal" value="' + esc(amount) + '"><span class="cur">' + esc(S.settings.currency) + '</span></div>' +
      '<div class="hint" id="p-hint">' + esc(t('amount_hint', { n: moneyBare(lg.outstanding) })) + '</div>' +
      '<div style="margin-top:8px"><button type="button" class="btn xs tint" data-act="fill-full">' + esc(t('pay_full')) + '</button></div></div>' +
    field(t('f_date'), '<input class="input" id="p-date" type="date" value="' + todayStr() + '">') +
    field(t('f_notes'), '<input class="input" id="p-note" placeholder="' + esc(t('f_notes_ph')) + '">');

  var el = openSheet({
    title: t('new_payment'), body: body,
    foot: '<button class="btn primary block" data-act="save-payment">' + esc(t('save')) + '</button>'
  });

  $('#p-student', el).addEventListener('change', function (){
    var s = studentById($('#p-student', el).value);
    if (!s) return;
    var l2 = Core.ledgerFor(s, ctx());
    $('#p-amount', el).value = l2.outstanding > 0 ? l2.outstanding : s.fee;
    $('#p-hint', el).textContent = t('amount_hint', { n: moneyBare(l2.outstanding) });
  });
}

function savePayment(){
  var el = sheetEl;
  var sid = $('#p-student', el).value;
  var amount = parseFloat(String($('#p-amount', el).value).replace(/[^0-9.]/g, ''));
  var date = $('#p-date', el).value || todayStr();
  var note = $('#p-note', el).value.trim();
  if (!(amount > 0) || isNaN(amount)){ $('#p-amount', el).classList.add('err'); toast(t('err_amount')); return; }
  S.payments.push({ id: uid('pm'), studentId: sid, date: date, amount: amount, note: note, createdAt: new Date().toISOString() });
  saveDB(); closeSheet(); toast(t('saved')); renderAll();
}

/* ---------- reminder ---------- */
function reminderSheet(id){
  var s = studentById(id);
  if (!s) return;
  var lg = Core.ledgerFor(s, ctx());
  var msg = Core.reminderText(s, lg, S.settings, lang());
  if (lg.outstanding <= 0) msg = t('reminder_empty');

  var body = '<div class="field"><label>' + esc(t('reminder_title')) + '</label>' +
    '<textarea class="input" id="r-text" style="min-height:132px;font-size:15px">' + esc(msg) + '</textarea></div>' +
    '<div class="tiny muted" style="line-height:1.5">' + (lang() === 'en'
      ? 'Edit the wording if you like, then copy it and send it to the parent.'
      : 'ممكن تعديل الكلام، وبعد كده النسخ والإرسال لولي الأمر.') + '</div>';

  openSheet({
    title: t('remind') + ' — ' + s.name, body: body,
    foot: '<div class="actions2">' +
      '<button class="btn" data-act="copy-reminder">' + I.copy + esc(t('copy')) + '</button>' +
      (s.phone ? '<a class="btn primary" href="' + waLink(s.phone, msg) + '" target="_blank" rel="noopener">' + I.wa + esc(t('open_whatsapp')) + '</a>'
                : '<button class="btn primary" data-act="copy-reminder">' + esc(t('copy')) + '</button>') +
      '</div>'
  });
}

function copyText(text){
  if (navigator.clipboard && navigator.clipboard.writeText){
    return navigator.clipboard.writeText(text).then(function (){ return true; }).catch(function (){ return fallbackCopy(text); });
  }
  return Promise.resolve(fallbackCopy(text));
}
function fallbackCopy(text){
  var ta = document.createElement('textarea');
  ta.value = text; ta.setAttribute('readonly', '');
  ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select(); ta.setSelectionRange(0, text.length);
  var ok = false;
  try { ok = document.execCommand('copy'); } catch (e){ ok = false; }
  document.body.removeChild(ta);
  return ok;
}

/* ---------- waive month ---------- */
function waiveSheet(id, key){
  var s = studentById(id);
  if (!s) return;
  openSheet({
    title: Core.monthLabel(key, lang()),
    body: '<div class="small muted" style="line-height:1.6">' + esc(t('waive_hint')) + '</div>',
    foot: '<button class="btn primary block" data-act="do-waive" data-id="' + id + '" data-key="' + key + '">' + esc(t('waive')) + '</button>'
  });
}
function doWaive(id, key){
  var s = studentById(id);
  if (!s) return;
  s.waivedMonths = s.waivedMonths || [];
  if (s.waivedMonths.indexOf(key) < 0) s.waivedMonths.push(key);
  saveDB(); closeSheet(); toast(t('saved')); renderAll();
}

/* ---------- settings ---------- */
function settingsSheet(){
  var set = S.settings;
  var body =
    field(t('language'), '<div class="seg-input" id="s-lang">' +
      '<button type="button" data-lang="ar" class="' + (set.lang === 'ar' ? 'on' : '') + '">العربية</button>' +
      '<button type="button" data-lang="en" class="' + (set.lang === 'en' ? 'on' : '') + '">English</button>' +
      '</div>') +
    field(t('late_days'), '<div class="amount-input"><input class="input num" id="s-late" inputmode="numeric" value="' + esc(set.lateDays) + '"><span class="cur">' + (lang() === 'en' ? 'days' : 'يوم') + '</span></div>', t('late_days_hint')) +
    '<div class="field-2">' +
      field(t('due_day'), '<input class="input num" id="s-due" inputmode="numeric" value="' + esc(set.dueDay) + '">') +
      field(t('currency'), '<select class="input" id="s-cur">' +
        ['ج.م', 'ر.س', 'د.إ', 'د.ك', 'ر.ع', 'USD', 'EUR'].map(function (c){
          return '<option value="' + c + '"' + (c === set.currency ? ' selected' : '') + '>' + c + '</option>';
        }).join('') + '</select>') +
    '</div>' +
    field(t('theme'), '<div class="seg-input" id="s-theme">' +
      ['auto', 'light', 'dark'].map(function (k){
        return '<button type="button" data-theme="' + k + '" class="' + (set.theme === k ? 'on' : '') + '">' + esc(t('theme_' + k)) + '</button>';
      }).join('') + '</div>') +
    notifSettingsBlock() +
    '<div class="sep"></div>' +
    '<div class="actions2"><button class="btn" data-act="export-json">' + I.download + esc(t('export_json')) + '</button>' +
      '<button class="btn" data-act="import-json">' + I.upload + esc(t('import_json')) + '</button></div>' +
    '<div class="sep"></div>' +
    '<div style="text-align:center;margin:6px 0 10px"><img src="icons/logo-full.png" alt="سجل" style="width:190px;max-width:70%;height:auto;border-radius:18px"></div>' +
    '<div class="note">' + esc(t('about_text')) + '</div>' +
    '<div style="margin-top:12px"><button class="btn danger block" data-act="reset">' + I.trash + esc(t('reset_data')) + '</button></div>';

  var el = openSheet({ title: t('settings'), body: body, foot: '<button class="btn primary block" data-act="save-settings">' + esc(t('save')) + '</button>' });

  $('#s-lang', el).addEventListener('click', function (ev){
    var b = ev.target.closest('[data-lang]'); if (!b) return;
    $$('#s-lang button', el).forEach(function (x){ x.classList.toggle('on', x === b); });
  });
  $('#s-theme', el).addEventListener('click', function (ev){
    var b = ev.target.closest('[data-theme]'); if (!b) return;
    $$('#s-theme button', el).forEach(function (x){ x.classList.toggle('on', x === b); });
  });
}

function saveSettings(){
  var el = sheetEl;
  var l = ($('#s-lang button.on', el) || {}).getAttribute ? $('#s-lang button.on', el).getAttribute('data-lang') : 'ar';
  var th = $('#s-theme button.on', el) ? $('#s-theme button.on', el).getAttribute('data-theme') : 'auto';
  var late = parseInt($('#s-late', el).value, 10);
  var due = parseInt($('#s-due', el).value, 10);
  var cur = $('#s-cur', el).value;
  if (isNaN(late) || late < 0) late = 0;
  if (isNaN(due) || due < 1 || due > 28) due = 1;
  var cfg = notifCfg();
  var before = parseInt($('#s-before', el).value, 10);
  if (isNaN(before) || before < 0 || before > 240) before = 10;
  cfg.beforeMin = before;
  var atBtn = $('#s-attime button.on', el);
  cfg.atTime = atBtn ? atBtn.getAttribute('data-v') === '1' : true;
  S.settings.lang = l; S.settings.theme = th; S.settings.lateDays = late; S.settings.dueDay = due; S.settings.currency = cur;
  saveDB(); closeSheet(); toast(t('saved')); renderAll();
}

/* ---------- export / import ---------- */
function download(name, content, mime){
  var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function (){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
}

function exportJSON(){
  S.settings.lastBackup = todayStr();
  saveDB();
  var payload = JSON.stringify({ app: 'hessba', version: 1, exportedAt: new Date().toISOString(), data: S }, null, 1);
  download('hessba-backup-' + todayStr() + '.json', payload, 'application/json');
  toast(t('saved'));
  renderAll();
}

function exportCSV(){
  var key = UI.reportKey || Core.monthKeyOf(Core.today0());
  var rep = Core.monthlyReport(S.students, ctx(), key);
  var l = lang();
  var head = ['الطالب', 'الصف', 'المادة', 'طريقة الحساب', 'عدد الحصص', 'المستحق', 'المدفوع', 'المتبقي'];
  if (l === 'en') head = ['Student', 'Grade', 'Subject', 'Billing', 'Lessons', 'Charged', 'Paid', 'Outstanding'];
  var lines = [head.join(',')];
  rep.rows.forEach(function (r){
    var s = r.student;
    var row = [
      '"' + String(s.name || '').replace(/"/g, '""') + '"',
      '"' + String(s.grade || '').replace(/"/g, '""') + '"',
      '"' + String(s.subject || '').replace(/"/g, '""') + '"',
      s.mode === 'month' ? (l === 'en' ? 'Monthly' : 'بالشهر') : (l === 'en' ? 'Per lesson' : 'بالحصة'),
      r.lessons, r.expected, r.paidInMonth, r.outstanding
    ];
    lines.push(row.join(','));
  });
  var totalRow = ['"' + (l === 'en' ? 'Total' : 'الإجمالي') + '"', '', '', '', rep.totals.lessons, rep.totals.expected, rep.totals.paidInMonth, rep.totals.outstanding];
  lines.push(totalRow.join(','));
  download('hessba-' + key + '.csv', '\ufeff' + lines.join('\r\n'), 'text/csv;charset=utf-8');
  toast(t('saved'));
}

/* ---------- weekly backups on the phone (Android) ---------- */
function nativeBackups(){
  try {
    if (!window.SegelAndroid || !window.SegelAndroid.listBackups) return [];
    return JSON.parse(window.SegelAndroid.listBackups() || '[]');
  } catch (e) { return []; }
}

function openRestoreFolder(){
  var items = nativeBackups();
  if (!items.length){
    toast(t('restore_folder_empty'));
    return;
  }
  var l = lang();
  var rows = items.map(function (it){
    var d = new Date(Number(it.date) || Date.now());
    var size = Math.max(1, Math.round((Number(it.size) || 0) / 1024));
    var label = d.getDate() + ' ' + (l === 'en'
      ? ['January','February','March','April','May','June','July','August','September','October','November','December'][d.getMonth()]
      : ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][d.getMonth()]) + ' ' + d.getFullYear();
    return '<div class="li" data-act="restore-file" data-uri="' + esc(it.uri) + '">' +
      '<div class="av b">' + I.download + '</div>' +
      '<div class="main"><div class="t" style="font-size:15px">' + esc(label) + '</div>' +
      '<div class="s">' + size + ' KB</div></div>' +
      '<div class="end"><span class="pill b">' + esc(t('restore_from_folder')) + '</span></div></div>';
  }).join('');
  openSheet({
    title: t('restore_pick'),
    body: '<div class="list">' + rows + '</div>',
    foot: '<button class="btn block" data-act="cancel-sheet">' + esc(t('cancel')) + '</button>'
  });
}

function restoreFromFolder(uri){
  if (!uri) return;
  var raw = null;
  try { raw = window.SegelAndroid.readBackup(uri); } catch (e) { raw = null; }
  var data = null;
  try { data = JSON.parse(raw || 'null'); } catch (e) { data = null; }
  if (!data || typeof data !== 'object' || !Array.isArray(data.students)){
    toast(t('restore_err'));
    return;
  }
  askConfirm({ title: t('restore_from_folder'), body: t('restore_confirm'), ok: t('restore_from_folder'), danger: false })
    .then(function (yes){
      if (!yes) return;
      S = Object.assign(defaultDB(), data);
      S.settings = Object.assign(defaultDB().settings, data.settings || {});
      saveDB();
      UI.tab = 'home'; location.hash = '#/home';
      renderAll();
      toast(t('restore_done'));
    });
}

function importJSON(){
  var inp = document.createElement('input');
  inp.type = 'file'; inp.accept = '.json,application/json';
  inp.style.position = 'fixed'; inp.style.top = '-1000px';
  document.body.appendChild(inp);
  inp.addEventListener('change', function (){
    var f = inp.files && inp.files[0];
    if (!f) return;
    var fr = new FileReader();
    fr.onload = function (){
      try {
        var obj = JSON.parse(String(fr.result));
        var d = obj && obj.data ? obj.data : obj;
        if (!d || !Array.isArray(d.students)) throw new Error('bad');
        askConfirm({ title: t('import_json'), body: lang() === 'en' ? 'Replace all current data with this backup?' : 'هيتم استبدال كل البيانات الحالية بالنسخة دي. تكمل؟', ok: t('import_json'), danger: false })
          .then(function (yes){
            if (!yes) return;
            S = { v: 1, createdAt: d.createdAt || new Date().toISOString(),
                  settings: Object.assign(defaultDB().settings, d.settings || {}),
                  students: d.students || [], lessons: d.lessons || [], payments: d.payments || [] };
            saveDB(); toast(t('restore_done')); renderAll();
          });
      } catch (e){ toast(t('restore_err')); }
    };
    fr.readAsText(f);
    document.body.removeChild(inp);
  });
  inp.click();
}

/* ============================================================
   lessons: a first-class section
   ============================================================ */

function studentLessonStats(sid, key){
  var month = 0, total = 0, missed = 0, missedMonth = 0;
  for (var i = 0; i < S.lessons.length; i++){
    var x = S.lessons[i];
    if (x.studentId !== sid) continue;
    var inMonth = Core.monthKeyOf(Core.parseYMD(x.date)) === key;
    if (x.status === 'attended'){ total++; if (inMonth) month++; }
    else { missed++; if (inMonth) missedMonth++; }
  }
  return { month: month, total: total, missed: missed, missedMonth: missedMonth };
}

function ensureLessonState(){
  if (!UI.lessonKey) UI.lessonKey = Core.monthKeyOf(Core.today0());
  if (!UI.pick) UI.pick = [];
  if (!UI.lessonDate) UI.lessonDate = todayStr();
  if (!UI.lessonStatus) UI.lessonStatus = 'attended';
}

function viewLessons(){
  ensureLessonState();
  var l = lang();
  var active = S.students.filter(function (s){ return !s.archived; });
  var key = UI.lessonKey;
  var monthLessons = S.lessons.filter(function (x){ return Core.monthKeyOf(Core.parseYMD(x.date)) === key; })
    .sort(function (a, b){ return a.date === b.date ? 0 : (a.date < b.date ? 1 : -1); });
  var attendedN = monthLessons.filter(function (x){ return x.status === 'attended'; }).length;
  var missedN = monthLessons.length - attendedN;

  var out = '<div class="card pad" style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">' +
    '<button class="iconbtn plain sm" data-act="lesson-prev">' + arrow('prev') + '</button>' +
    '<div style="text-align:center"><div class="tiny muted" style="font-weight:700">' + esc(t('month')) + '</div>' +
    '<div style="font-size:17px;font-weight:800">' + esc(Core.monthLabel(key, l)) + '</div></div>' +
    '<button class="iconbtn plain sm" data-act="lesson-next">' + arrow('next') + '</button>' +
    '</div>';

  out += '<div class="grid3" style="margin-top:10px">' +
    '<div class="stat green"><div class="k"><i class="dot g"></i>' + esc(t('attended_short')) + '</div><div class="v num">' + attendedN + '</div></div>' +
    '<div class="stat red"><div class="k"><i class="dot r"></i>' + esc(t('missed')) + '</div><div class="v num">' + missedN + '</div></div>' +
    '<div class="stat"><div class="k"><i class="dot b"></i>' + esc(t('students_count')) + '</div><div class="v num">' + active.length + '</div></div>' +
    '</div>';

  if (!active.length){
    out += '<div class="empty"><div class="ic">' + I.book + '</div><h3>' + esc(t('no_students')) + '</h3><p>' + esc(t('no_students_sub')) + '</p>' +
      '<button class="btn primary" style="margin-top:16px" data-act="new-student">' + I.plus + esc(t('add_student')) + '</button></div>';
    return out;
  }

  /* ---- one-tap logging ---- */
  out += '<div class="card pad" style="margin-top:12px">' +
    '<div class="strong" style="font-size:15px;margin-bottom:2px">' + esc(t('log_quick')) + '</div>' +
    '<div class="tiny muted" style="margin-bottom:10px">' + esc(t('pick_students')) + '</div>' +
    '<div class="chipwrap" style="max-height:150px;overflow-y:auto">' +
      active.map(function (s){
        var on = UI.pick.indexOf(s.id) >= 0;
        return '<button type="button" class="chip ' + (on ? 'on' : '') + '" data-act="pick-student" data-id="' + s.id + '">' +
          (on ? I.check.replace('<svg', '<svg style="width:13px;height:13px"') : '') + esc(s.name) + '</button>';
      }).join('') +
    '</div>' +
    '<div class="field-2" style="margin-top:12px">' +
      '<div class="field" style="margin:0"><label>' + esc(t('f_date')) + '</label>' +
        '<input class="input" id="lq-date" type="date" value="' + esc(UI.lessonDate) + '"></div>' +
      '<div class="field" style="margin:0"><label>' + esc(t('f_status')) + '</label>' +
        '<div class="seg-input" id="lq-status">' +
          '<button type="button" data-st="attended" class="' + (UI.lessonStatus === 'attended' ? 'on' : '') + '">' + esc(t('attended_short')) + '</button>' +
          '<button type="button" data-st="absent" class="' + (UI.lessonStatus === 'absent' ? 'on' : '') + '">' + esc(t('log_absent')) + '</button>' +
        '</div></div>' +
    '</div>' +
    '<button type="button" class="chip ' + (UI.evalNext ? 'on' : '') + '" style="margin-top:12px" data-act="toggle-evalnext">' +
      esc(t('eval_optional')) + '</button>' +
    '<div class="tiny muted" style="margin-top:6px">' + esc(t('eval_hint')) + '</div>' +
    '<button class="btn primary block" style="margin-top:10px" data-act="log-quick">' + I.check +
      esc(UI.pick.length > 1 ? t('save_n', { n: UI.pick.length }) : t('log_quick')) + '</button>' +
    '</div>';

  /* ---- per student counts ---- */
  out += '<div class="h-sec"><span>' + esc(t('counts_title')) + '</span><span class="tiny muted">' + esc(Core.monthLabelShort(key, l)) + '</span></div>';
  var rows = active.map(function (s){
    return { s: s, st: studentLessonStats(s.id, key) };
  }).sort(function (a, b){ return (b.st.month - a.st.month) || a.s.name.localeCompare(b.s.name, 'ar'); });
  out += '<div class="list">' + rows.map(function (r){
    return '<div class="li" data-act="open-student" data-id="' + r.s.id + '">' +
      '<div class="av">' + esc(initials(r.s.name)) + '</div>' +
      '<div class="main"><div class="t" style="font-size:15px">' + esc(r.s.name) + '</div>' +
        '<div class="s">' + esc(t('lessons_total')) + ' ' + r.st.total +
          (r.st.missed ? ' · ' + esc(t('missed')) + ' ' + r.st.missed : '') + '</div></div>' +
      '<div class="end"><div class="amt"><b>' + r.st.month + '</b><span>' + esc(t('report_lessons')) + '</span></div></div></div>';
  }).join('') + '</div>';

  /* ---- the month's log ---- */
  out += '<div class="h-sec"><span>' + esc(t('lessons')) + '</span><span class="tiny muted">' + monthLessons.length + '</span></div>';
  if (!monthLessons.length){
    out += '<div class="card pad small muted center">' + esc(t('lessons_empty')) + '</div>';
  } else {
    var groups = {}, order = [];
    monthLessons.forEach(function (x){
      if (!groups[x.date]){ groups[x.date] = []; order.push(x.date); }
      groups[x.date].push(x);
    });
    out += '<div class="stack">' + order.map(function (date){
      var items = groups[date];
      return '<div class="card">' +
        '<div style="padding:11px 14px 6px;display:flex;justify-content:space-between;align-items:center">' +
          '<div class="small strong">' + esc(Core.dateLabel(date, l)) + '</div>' +
          '<div class="tiny muted">' + esc(Core.dayName(date, l)) + '</div></div>' +
        items.map(function (x){
          var s = studentById(x.studentId) || { name: '—' };
          var ok = x.status === 'attended';
          return '<div class="li" style="border-top:1px solid var(--line-2)">' +
            '<div class="av ' + (ok ? 'g' : 'r') + '" style="width:34px;height:34px;border-radius:11px">' +
              (ok ? I.check.replace('<svg', '<svg style="width:15px;height:15px"') : I.x.replace('<svg', '<svg style="width:13px;height:13px"')) + '</div>' +
            '<div class="main"><div class="t" style="font-size:14.5px">' + esc(s.name) + '</div>' +
              '<div class="s">' + esc(ok ? t('attended') : t('log_absent')) +
              (ok && s.mode !== 'month' ? ' · ' + moneyBare((x.amount === 0 || x.amount) ? x.amount : s.fee) : '') + '</div></div>' +
            (ok
              ? (x.eval && x.eval.rating
                  ? '<button class="btn xs" style="background:var(--amber-soft);color:var(--amber);border:0" data-act="edit-eval" data-id="' + x.id + '">' + starsHtml(x.eval.rating, 10) + '</button>'
                  : '<button class="btn xs" style="background:var(--bg-soft);color:var(--muted);border:0" data-act="edit-eval" data-id="' + x.id + '">' + esc(t('eval')) + '</button>')
              : '') +
            '<button class="iconbtn plain sm" data-act="del-lesson" data-id="' + x.id + '">' + I.trash + '</button>' +
            '</div>';
        }).join('') + '</div>';
    }).join('') + '</div>';
  }
  return out;
}

function logQuick(){
  ensureLessonState();
  if (!UI.pick.length){ toast(t('pick_one')); return; }
  var date = UI.lessonDate || todayStr();
  var status = UI.lessonStatus || 'attended';
  UI.pick.forEach(function (sid){
    var s = studentById(sid);
    if (!s) return;
    S.lessons.push({ id: uid('ls'), studentId: sid, date: date, status: status, createdAt: new Date().toISOString() });
  });
  var n = UI.pick.length;
  var lastId = S.lessons[S.lessons.length - 1].id;
  var wantEval = UI.evalNext && n === 1;
  UI.pick = [];
  saveDB();
  toast(t('save_n', { n: n }));
  renderAll();
  if (wantEval) setTimeout(function (){ evalSheet(lastId); }, 260);
}

/* ============================================================
   schedule, today's lessons and reminders
   ============================================================ */

function notifCfg(){
  if (!S.settings.notify) S.settings.notify = { enabled: false, beforeMin: 10, atTime: true };
  return S.settings.notify;
}
function bridge(){ return window.SegelAndroid || null; }
function notifPermission(){
  try { return (typeof Notification !== 'undefined') ? Notification.permission : 'unsupported'; }
  catch (e){ return 'unsupported'; }
}

function reminderTitle(e){
  return lang() === 'en' ? e.name : e.name;
}
function reminderBody(e){
  var at = Core.hmLabel(e.time, lang());
  if (e.kind === 'before'){
    return lang() === 'en' ? 'Lesson at ' + at : 'الحصة الساعة ' + at;
  }
  return lang() === 'en' ? 'Your lesson starts now (' + at + ')' : 'ميعاد الحصة دلوقتي (' + at + ')';
}

/* hand the next days of reminders to the Android shell (fires with the app closed) */
function syncNativeSchedule(){
  var b = bridge();
  if (!b || !b.setSchedule) return;
  var cfg = notifCfg();
  var events = [];
  if (cfg.enabled && S.settings.notify !== false){
    var now = Date.now();
    Core.upcomingReminders(S.students, S.settings, Core.today0(), 12).forEach(function (e){
      if (e.at.getTime() <= now) return;
      events.push({ id: e.id, at: e.at.getTime(), title: reminderTitle(e), body: reminderBody(e) });
    });
  }
  try { b.setSchedule(JSON.stringify(events)); } catch (err){}
}

/* in-page reminders: works while the app is open (any platform) */
var firedIds = {};
function loadFired(){
  try { firedIds = JSON.parse(localStorage.getItem('hesabti.fired') || '{}'); } catch (e){ firedIds = {}; }
  var today = todayStr();
  Object.keys(firedIds).forEach(function (k){ if (k.indexOf(today) !== 0 && firedIds[k] !== today) { /* keep, pruned below */ } });
}
function markFired(id){
  firedIds[id] = todayStr();
  var keys = Object.keys(firedIds);
  if (keys.length > 400){ keys.slice(0, 200).forEach(function (k){ delete firedIds[k]; }); }
  try { localStorage.setItem('hesabti.fired', JSON.stringify(firedIds)); } catch (e){}
}
function checkDueReminders(){
  var cfg = notifCfg();
  if (!cfg.enabled) return;
  if (notifPermission() !== 'granted') return;
  var now = Date.now();
  Core.upcomingReminders(S.students, S.settings, Core.today0(), 2).forEach(function (e){
    var delta = now - e.at.getTime();
    if (delta >= 0 && delta < 90000 && !firedIds[e.id]){
      markFired(e.id);
      try {
        new Notification(reminderTitle(e), {
          body: reminderBody(e), tag: e.id, lang: lang(), dir: lang() === 'en' ? 'ltr' : 'rtl',
          icon: 'icons/icon-192.png', badge: 'icons/icon-192.png'
        });
      } catch (err){}
    }
  });
}

function syncReminders(){
  syncNativeSchedule();
  checkDueReminders();
}

function askNotifications(){
  var b = bridge();
  if (b && b.requestNotifPermission){ try { b.requestNotifPermission(); } catch (e){} }
  if (typeof Notification === 'undefined'){
    toast(t('notif_unsupported'));
    return Promise.resolve('unsupported');
  }
  if (Notification.permission === 'granted') return Promise.resolve('granted');
  try {
    return Notification.requestPermission().then(function (r){
      if (r === 'granted') toast(t('notif_granted'));
      else toast(t('notif_denied'));
      renderView();
      return r;
    });
  } catch (e){ return Promise.resolve('denied'); }
}

/* ---------- schedule UI ---------- */
function dayNameShort(d, l){
  var ar = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var en = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return (l === 'en' ? en : ar)[Number(d) % 7];
}

function scheduleCard(s){
  var l = lang();
  var slots = (s.schedule || []).slice().sort(function (a, b){
    return (Number(a.day) - Number(b.day)) || (Core.parseHM(a.time).h * 60 + Core.parseHM(a.time).m) - (Core.parseHM(b.time).h * 60 + Core.parseHM(b.time).m);
  });
  var out = '<div class="card pad" style="margin-top:12px">' +
    '<div class="row-between"><div class="strong small">' + esc(t('schedule')) + '</div>' +
    '<button class="btn xs tint" data-act="add-slot" data-id="' + s.id + '">' + I.plus + esc(t('add_slot')) + '</button></div>';
  if (!slots.length){
    out += '<div class="tiny muted" style="margin-top:8px">' + esc(t('no_schedule')) + '</div>';
  } else {
    out += '<div class="stack" style="margin-top:10px;gap:7px">' + slots.map(function (sl){
      return '<div style="display:flex;align-items:center;gap:10px;background:var(--bg-soft);border-radius:12px;padding:9px 11px">' +
        '<div style="flex:1"><div class="small strong">' + esc(dayNameShort(sl.day, l)) + ' · ' + esc(Core.hmLabel(sl.time, l)) + '</div>' +
        '<div class="tiny muted">' + (Number(sl.dur) || 60) + ' ' + esc(t('minutes')) + '</div></div>' +
        '<button class="iconbtn plain sm" data-act="del-slot" data-id="' + s.id + '" data-slot="' + sl.id + '">' + I.trash + '</button>' +
        '</div>';
    }).join('') + '</div>';
  }
  out += '<div class="tiny muted" style="margin-top:9px;line-height:1.5">' + esc(t('schedule_hint')) + '</div>';
  out += '</div>';
  return out;
}

function slotSheet(studentId){
  var s = studentById(studentId);
  if (!s) return;
  var l = lang();
  var body = '<div class="field"><label>' + esc(t('slot_day')) + '</label>' +
    '<div class="chipwrap" id="sl-day">' +
      [6, 0, 1, 2, 3, 4, 5].map(function (d, i){
        return '<button type="button" class="chip ' + (i === 0 ? 'on' : '') + '" data-day="' + d + '">' + esc(dayNameShort(d, l)) + '</button>';
      }).join('') + '</div></div>' +
    '<div class="field-2">' +
      '<div class="field"><label>' + esc(t('slot_time')) + '</label><input class="input num" id="sl-time" type="time" value="17:00"></div>' +
      '<div class="field"><label>' + esc(t('slot_dur')) + '</label><input class="input num" id="sl-dur" inputmode="numeric" value="60"></div>' +
    '</div>' +
    '<div class="tiny muted">' + esc(t('slot_hint')) + '</div>';

  var el = openSheet({
    title: t('add_slot') + ' — ' + s.name,
    body: body,
    foot: '<button class="btn primary block" data-act="save-slot" data-id="' + s.id + '">' + esc(t('save')) + '</button>'
  });
  $('#sl-day', el).addEventListener('click', function (ev){
    var b = ev.target.closest('[data-day]');
    if (!b) return;
    $$('#sl-day button', el).forEach(function (x){ x.classList.toggle('on', x === b); });
  });
}

function saveSlot(studentId){
  var s = studentById(studentId);
  if (!s) return;
  var el = sheetEl;
  var dayBtn = $('#sl-day button.on', el);
  var day = dayBtn ? Number(dayBtn.getAttribute('data-day')) : 6;
  var time = $('#sl-time', el).value || '17:00';
  var dur = parseInt($('#sl-dur', el).value, 10);
  if (!(dur > 0)) dur = 60;
  s.schedule = s.schedule || [];
  s.schedule.push({ id: uid('sl'), day: day, time: time, dur: dur });
  saveDB(); closeSheet(); toast(t('saved')); renderAll(); syncReminders();
}

function delSlot(studentId, slotId){
  var s = studentById(studentId);
  if (!s) return;
  s.schedule = (s.schedule || []).filter(function (x){ return x.id !== slotId; });
  saveDB(); renderAll(); syncReminders();
}

/* ---------- today's lessons ---------- */
function todayCard(){
  var l = lang();
  var slots = Core.todaySlots(S.students, ctx(), todayStr());
  var out = '<div class="card pad" style="margin-top:12px">' +
    '<div class="row-between"><div class="strong small">' + esc(t('today_lessons')) + '</div>' +
      '<div class="tiny muted">' + esc(t('today')) + '</div></div>';
  if (!slots.length){
    out += '<div class="tiny muted" style="margin-top:8px">' + esc(t('today_none')) + '</div></div>';
    return out;
  }
  out += '<div style="margin-top:8px">' + slots.slice(0, 6).map(function (slot){
    return '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid var(--line-2)">' +
      '<div style="min-width:64px"><div class="small strong num">' + esc(Core.hmLabel(slot.time, l)) + '</div>' +
        '<div class="tiny muted">' + slot.dur + ' ' + esc(t('minutes')) + '</div></div>' +
      '<div style="flex:1;min-width:0"><div class="small strong" data-act="open-student" data-id="' + slot.studentId + '">' + esc(slot.name) + '</div></div>' +
      (slot.logged
        ? '<span class="pill g">' + I.check.replace('<svg', '<svg style="width:12px;height:12px"') + esc(t('logged')) + '</span>'
        : '<button class="btn xs tint" data-act="log-slot" data-id="' + slot.studentId + '">' + esc(t('log_it')) + '</button>') +
      '</div>';
  }).join('') + '</div></div>';
  return out;
}

function logFromSlot(studentId){
  var s = studentById(studentId);
  if (!s) return;
  S.lessons.push({ id: uid('ls'), studentId: studentId, date: todayStr(), status: 'attended', createdAt: new Date().toISOString() });
  saveDB(); toast(t('saved')); renderAll();
}

/* ---------- notifications settings block ---------- */
function notifSettingsBlock(){
  var cfg = notifCfg();
  var perm = notifPermission();
  var isAndroid = !!(bridge() && bridge().setSchedule);
  var statusLine, statusCls = 'banner b';
  if (isAndroid){
    statusLine = t('notif_note_android');
  } else if (perm === 'granted'){
    statusLine = t('notif_note_granted');
  } else if (perm === 'denied'){
    statusLine = t('notif_note_denied');
    statusCls = 'banner';
  } else if (perm === 'unsupported'){
    statusLine = t('notif_note_unsupported');
    statusCls = 'banner';
  } else {
    statusLine = t('notif_note_ask');
    statusCls = 'banner';
  }
  return '<div class="sep"></div>' +
    '<div class="row-between" style="margin-bottom:4px">' +
      '<div><div class="strong small">' + esc(t('notif_master')) + '</div>' +
      '<div class="tiny muted" style="margin-top:2px">' + esc(t('notif_master_hint')) + '</div></div>' +
      '<button class="switch ' + (cfg.enabled ? 'on' : '') + '" data-act="toggle-notify" aria-label="notifications"><i></i></button>' +
    '</div>' +
    '<div class="field-2" style="margin-top:10px">' +
      '<div class="field" style="margin:0"><label>' + esc(t('notif_before')) + '</label>' +
        '<div class="amount-input"><input class="input num" id="s-before" inputmode="numeric" value="' + esc(cfg.beforeMin) + '"><span class="cur">' + esc(t('minutes')) + '</span></div></div>' +
      '<div class="field" style="margin:0"><label>' + esc(t('notif_at_time')) + '</label>' +
        '<div class="seg-input" id="s-attime">' +
          '<button type="button" data-v="1" class="' + (cfg.atTime !== false ? 'on' : '') + '">' + esc(t('yes')) + '</button>' +
          '<button type="button" data-v="0" class="' + (cfg.atTime === false ? 'on' : '') + '">' + esc(t('no')) + '</button>' +
        '</div></div>' +
    '</div>' +
    (perm !== 'granted' && !isAndroid
      ? '<button class="btn tint block" style="margin-top:6px" data-act="ask-notif">' + I.bell + esc(t('notif_enable')) + '</button>'
      : '') +
    '<div class="' + statusCls + '" style="margin-top:10px">' + I.alert + '<span>' + esc(statusLine) + '</span></div>';
}

/* ============================================================
   evaluations: per lesson, over time, and the monthly report
   ============================================================ */

var EVAL_TAGS = ['level', 'homework', 'behaviour', 'attendance'];
function tagLabel(k){ return t('tag_' + k); }

function lessonEval(l){ return l && l.eval ? l.eval : null; }

function evalsFor(sid, key){
  var out = [];
  S.lessons.forEach(function (l){
    if (l.studentId !== sid || !l.eval) return;
    if (key && Core.monthKeyOf(Core.parseYMD(l.date)) !== key) return;
    out.push({ lesson: l, ev: l.eval });
  });
  out.sort(function (a, b){ return a.lesson.date < b.lesson.date ? 1 : -1; });
  return out;
}

function evalStats(sid, key){
  var list = evalsFor(sid, key);
  var sum = 0, n = 0, tags = {}, notes = [];
  list.forEach(function (x){
    if (x.ev.rating) { sum += Number(x.ev.rating); n++; }
    (x.ev.tags || []).forEach(function (k){ tags[k] = (tags[k] || 0) + 1; });
    if (x.ev.note) notes.push({ date: x.lesson.date, note: x.ev.note });
  });
  var attended = 0, missed = 0;
  S.lessons.forEach(function (l){
    if (l.studentId !== sid) return;
    if (key && Core.monthKeyOf(Core.parseYMD(l.date)) !== key) return;
    if (l.status === 'attended') attended++; else missed++;
  });
  return { count: list.length, avg: n ? Math.round((sum / n) * 10) / 10 : 0, tags: tags, notes: notes, attended: attended, missed: missed, list: list };
}

function starsHtml(n, size){
  var s = '';
  for (var i = 1; i <= 5; i++){
    s += '<span style="color:' + (i <= Math.round(n) ? 'var(--amber)' : 'var(--line)') + ';font-size:' + (size || 13) + 'px;line-height:1">★</span>';
  }
  return s;
}

/* ---------- evaluation sheet for one lesson ---------- */
function evalSheet(lessonId){
  var lesson = S.lessons.filter(function (l){ return l.id === lessonId; })[0];
  if (!lesson) return;
  var s = studentById(lesson.studentId) || { name: '' };
  var ev = lesson.eval || { rating: 0, tags: [], note: '' };

  var body = '<div class="tiny muted" style="margin-bottom:10px">' + esc(s.name) + ' · ' + esc(Core.dateLabel(lesson.date, lang())) + '</div>' +
    '<div class="field"><label>' + esc(t('rating')) + '</label>' +
      '<div id="ev-rating" style="display:flex;gap:8px;justify-content:flex-start">' +
        [1,2,3,4,5].map(function (i){
          return '<button type="button" data-r="' + i + '" style="font-size:30px;line-height:1;color:' + (i <= ev.rating ? 'var(--amber)' : 'var(--line)') + '">★</button>';
        }).join('') +
      '</div></div>' +
    '<div class="field"><label>' + esc(t('tags')) + '</label>' +
      '<div class="chipwrap" id="ev-tags">' + EVAL_TAGS.map(function (k){
        return '<button type="button" class="chip ' + ((ev.tags || []).indexOf(k) >= 0 ? 'on' : '') + '" data-tag="' + k + '">' + esc(tagLabel(k)) + '</button>';
      }).join('') + '</div></div>' +
    '<div class="field"><label>' + esc(t('note')) + '</label>' +
      '<textarea class="input" id="ev-note" style="min-height:80px">' + esc(ev.note || '') + '</textarea></div>';

  var el = openSheet({
    title: t('eval'), body: body,
    foot: '<div class="actions2">' +
      (lesson.eval ? '<button class="btn danger" data-act="clear-eval" data-id="' + lessonId + '">' + esc(t('del')) + '</button>' : '<button class="btn" data-act="cancel-sheet">' + esc(t('cancel')) + '</button>') +
      '<button class="btn primary" data-act="save-eval" data-id="' + lessonId + '">' + esc(t('save')) + '</button></div>'
  });

  el.setAttribute('data-rating', String(ev.rating || 0));
  $('#ev-rating', el).addEventListener('click', function (e){
    var b = e.target.closest('[data-r]');
    if (!b) return;
    var v = Number(b.getAttribute('data-r'));
    el.setAttribute('data-rating', String(v));
    $$('#ev-rating button', el).forEach(function (x){
      x.style.color = Number(x.getAttribute('data-r')) <= v ? 'var(--amber)' : 'var(--line)';
    });
  });
  $('#ev-tags', el).addEventListener('click', function (e){
    var b = e.target.closest('[data-tag]');
    if (!b) return;
    b.classList.toggle('on');
  });
}

function saveEval(lessonId){
  var lesson = S.lessons.filter(function (l){ return l.id === lessonId; })[0];
  if (!lesson) return;
  var el = sheetEl;
  var rating = Number(el.getAttribute('data-rating') || 0);
  var tags = $$('#ev-tags .chip.on', el).map(function (x){ return x.getAttribute('data-tag'); });
  var note = $('#ev-note', el).value.trim();
  if (!rating && !tags.length && !note){ toast(t('pick_one')); return; }
  lesson.eval = { rating: rating, tags: tags, note: note, at: new Date().toISOString() };
  saveDB(); closeSheet(); toast(t('saved')); renderAll();
}

function clearEval(lessonId){
  var lesson = S.lessons.filter(function (l){ return l.id === lessonId; })[0];
  if (!lesson) return;
  delete lesson.eval;
  saveDB(); closeSheet(); toast(t('deleted')); renderAll();
}

/* ---------- student: evaluation history ---------- */
function evalSection(s){
  var l = lang();
  var all = evalsFor(s.id, null);
  var st = evalStats(s.id, null);
  var out = '<div class="h-sec"><span>' + esc(t('eval')) + '</span><span class="tiny muted">' + st.count + '</span></div>';
  if (!all.length){
    out += '<div class="card pad small muted center">' + esc(t('no_evals')) + '</div>';
    return out;
  }
  out += '<div class="card pad" style="display:flex;align-items:center;gap:14px">' +
    '<div style="text-align:center"><div class="num" style="font-size:30px;font-weight:800;letter-spacing:-1px">' + st.avg + '</div>' +
      '<div>' + starsHtml(st.avg, 12) + '</div>' +
      '<div class="tiny muted" style="margin-top:2px">' + esc(t('avg_rating')) + '</div></div>' +
    '<div style="flex:1">' + EVAL_TAGS.map(function (k){
      var n = st.tags[k] || 0;
      var pct = st.count ? Math.round(n / st.count * 100) : 0;
      return '<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px">' +
        '<div class="tiny" style="width:52px;color:var(--muted)">' + esc(tagLabel(k)) + '</div>' +
        '<div style="flex:1;height:6px;border-radius:99px;background:var(--bg-soft);overflow:hidden"><i style="display:block;height:100%;width:' + pct + '%;background:var(--brand);border-radius:99px"></i></div>' +
        '<div class="tiny num" style="width:18px;text-align:end">' + n + '</div></div>';
    }).join('') + '</div></div>';

  out += '<div class="list" style="margin-top:10px">' + all.map(function (x){
    return '<div class="li" data-act="edit-eval" data-id="' + x.lesson.id + '">' +
      '<div class="av ' + (x.ev.rating >= 4 ? 'g' : x.ev.rating >= 3 ? 'a' : 'r') + '" style="width:38px;height:38px;border-radius:12px;font-size:13px">' + (x.ev.rating || '—') + '</div>' +
      '<div class="main"><div class="t" style="font-size:14.5px">' + esc(Core.dateLabel(x.lesson.date, l)) + '</div>' +
      '<div class="s">' + (x.ev.note ? esc(x.ev.note) : (x.ev.tags || []).map(tagLabel).join(' · ') || esc(t('eval'))) + '</div></div>' +
      '<div class="end"><div>' + starsHtml(x.ev.rating, 11) + '</div></div></div>';
  }).join('') + '</div>';
  return out;
}

/* ---------- monthly report (screen + image) ---------- */
function monthReportData(s, key){
  var st = evalStats(s.id, key);
  var lg = Core.ledgerFor(s, ctx());
  var charged = 0, paid = 0;
  lg.charges.forEach(function (c){ if (Core.monthKeyOf(c.date) === key) charged += c.amount; });
  lg.payments.forEach(function (p){ if (Core.monthKeyOf(Core.parseYMD(p.date)) === key) paid += Number(p.amount) || 0; });
  var topTags = Object.keys(st.tags).sort(function (a, b){ return st.tags[b] - st.tags[a]; }).filter(function (k){ return st.tags[k] > 0; });
  return { student: s, key: key, stats: st, charged: charged, paid: paid, outstanding: lg.outstanding, topTags: topTags };
}

function monthReportSheet(sid, key){
  var s = studentById(sid);
  if (!s) return;
  var d = monthReportData(s, key);
  var l = lang();
  var body =
    '<div class="center" style="padding:4px 0 10px">' +
      '<div style="font-size:19px;font-weight:800">' + esc(s.name) + '</div>' +
      '<div class="small muted">' + esc([s.grade, s.subject].filter(Boolean).join(' · ')) + '</div>' +
      '<div class="pill b" style="margin-top:8px">' + esc(Core.monthLabel(key, l)) + '</div>' +
    '</div>' +
    '<div class="grid3">' +
      '<div class="stat green"><div class="k">' + esc(t('attended_short')) + '</div><div class="v num">' + d.stats.attended + '</div></div>' +
      '<div class="stat red"><div class="k">' + esc(t('missed')) + '</div><div class="v num">' + d.stats.missed + '</div></div>' +
      '<div class="stat amber"><div class="k">' + esc(t('avg_rating')) + '</div><div class="v num">' + (d.stats.avg || '—') + '</div></div>' +
    '</div>' +
    (d.topTags.length ? '<div class="card pad" style="margin-top:10px"><div class="tiny muted" style="font-weight:700;margin-bottom:6px">' + esc(t('tags_most')) + '</div>' +
      '<div class="chipwrap">' + d.topTags.map(function (k){ return '<span class="pill b">' + esc(tagLabel(k)) + ' × ' + d.stats.tags[k] + '</span>'; }).join('') + '</div></div>' : '') +
    '<div class="card pad" style="margin-top:10px">' +
      '<div class="row-between"><span class="small">' + esc(t('report_expected')) + '</span><span class="strong num">' + moneyBare(d.charged) + '</span></div>' +
      '<div class="row-between" style="margin-top:6px"><span class="small">' + esc(t('report_paid')) + '</span><span class="strong num" style="color:var(--green)">' + moneyBare(d.paid) + '</span></div>' +
      '<div class="row-between" style="margin-top:6px"><span class="small">' + esc(t('outstanding')) + '</span><span class="strong num" style="color:var(--amber)">' + moneyBare(d.outstanding) + '</span></div>' +
    '</div>' +
    (d.stats.notes.length ? '<div class="card pad" style="margin-top:10px"><div class="tiny muted" style="font-weight:700;margin-bottom:6px">' + esc(t('notes')) + '</div>' +
      d.stats.notes.map(function (n){ return '<div class="small" style="padding:5px 0;border-bottom:1px solid var(--line-2)"><span class="tiny muted">' + esc(Core.dateLabelShort(n.date, l)) + '</span> — ' + esc(n.note) + '</div>'; }).join('') + '</div>'
      : '<div class="card pad small muted center" style="margin-top:10px">' + esc(t('no_notes')) + '</div>');

  openSheet({
    title: t('month_report'),
    body: body,
    foot: '<div class="actions2">' +
      '<button class="btn" data-act="share-report" data-id="' + s.id + '">' + I.copy + esc(t('share')) + '</button>' +
      '<button class="btn primary" data-act="save-report" data-id="' + s.id + '">' + I.download + esc(t('save_image')) + '</button></div>'
  });
}

/* draw the report as a shareable image */
function reportCanvas(sid, key){
  var s = studentById(sid);
  var d = monthReportData(s, key);
  var W = 1080, H = 1480;
  var c = document.createElement('canvas');
  c.width = W; c.height = H;
  var x = c.getContext('2d');
  var FONT = '-apple-system, "SF Arabic", "Noto Sans Arabic", "Segoe UI", sans-serif';
  var cur = S.settings.currency || 'ج.م';

  // background
  x.fillStyle = '#F3F4F8'; x.fillRect(0, 0, W, H);
  var g = x.createLinearGradient(0, 0, W, 380);
  g.addColorStop(0, '#4B4DF7'); g.addColorStop(1, '#8B44E8');
  x.fillStyle = g; x.fillRect(0, 0, W, 360);

  x.direction = 'rtl'; x.textAlign = 'right';
  x.fillStyle = 'rgba(255,255,255,.85)'; x.font = '600 34px ' + FONT;
  x.fillText('سجل', W - 60, 92);
  x.fillStyle = '#fff'; x.font = '800 68px ' + FONT;
  x.fillText(s.name, W - 60, 190);
  x.font = '500 34px ' + FONT; x.fillStyle = 'rgba(255,255,255,.9)';
  x.fillText([s.grade, s.subject].filter(Boolean).join(' · '), W - 60, 245);
  x.font = '700 36px ' + FONT;
  x.fillText(Core.monthLabel(key, lang()), W - 60, 310);

  function card(y, h){
    x.fillStyle = '#fff';
    var r = 34;
    x.beginPath();
    x.moveTo(60 + r, y); x.lineTo(W - 60 - r, y); x.quadraticCurveTo(W - 60, y, W - 60, y + r);
    x.lineTo(W - 60, y + h - r); x.quadraticCurveTo(W - 60, y + h, W - 60 - r, y + h);
    x.lineTo(60 + r, y + h); x.quadraticCurveTo(60, y + h, 60, y + h - r);
    x.lineTo(60, y + r); x.quadraticCurveTo(60, y, 60 + r, y); x.closePath(); x.fill();
  }

  // numbers
  var y0 = 410;
  card(y0, 250);
  var cells = [
    [String(d.stats.attended), 'حصص حضرها'],
    [String(d.stats.missed), 'حصص غاب عنها'],
    [(d.stats.avg || '—') + (d.stats.avg ? '/5' : ''), 'متوسط التقدير']
  ];
  x.direction = 'ltr';
  cells.forEach(function (cell, i){
    var cx = W - 60 - 160 - i * 320;
    x.textAlign = 'center';
    x.fillStyle = i === 0 ? '#0FA95B' : i === 1 ? '#E03E45' : '#D98A00';
    x.font = '800 74px ' + FONT;
    x.fillText(cell[0], cx, y0 + 120);
    x.fillStyle = '#737D91'; x.font = '600 30px ' + FONT;
    x.fillText(cell[1], cx, y0 + 180);
  });
  x.direction = 'rtl';

  // tags
  var y1 = y0 + 290;
  if (d.topTags.length){
    card(y1, 150);
    x.textAlign = 'right'; x.fillStyle = '#0F131C'; x.font = '700 32px ' + FONT;
    x.fillText('أهم الملاحظات', W - 100, y1 + 58);
    x.font = '600 30px ' + FONT; x.fillStyle = '#4B4DF7';
    x.fillText(d.topTags.map(function (k){ return tagLabel(k) + ' × ' + d.stats.tags[k]; }).join('   ·   '), W - 100, y1 + 110);
  }

  // money
  var y2 = y1 + (d.topTags.length ? 190 : 10);
  card(y2, 240);
  x.textAlign = 'right'; x.fillStyle = '#0F131C'; x.font = '700 32px ' + FONT;
  x.fillText('الحساب', W - 100, y2 + 58);
  x.font = '600 32px ' + FONT; x.fillStyle = '#394152';
  x.fillText('المستحق ' + Core.fmtMoney(d.charged) + ' ' + cur, W - 100, y2 + 112);
  x.fillStyle = '#0FA95B';
  x.fillText('المدفوع ' + Core.fmtMoney(d.paid) + ' ' + cur, W - 100, y2 + 158);
  x.fillStyle = '#D98A00';
  x.fillText('المتبقي ' + Core.fmtMoney(d.outstanding) + ' ' + cur, W - 100, y2 + 204);

  // notes
  var y3 = y2 + 280;
  var notes = d.stats.notes.slice(0, 3);
  if (notes.length){
    card(y3, 100 + notes.length * 62);
    x.textAlign = 'right'; x.fillStyle = '#0F131C'; x.font = '700 32px ' + FONT;
    x.fillText('ملاحظات الشهر', W - 100, y3 + 56);
    x.font = '500 30px ' + FONT; x.fillStyle = '#394152';
    notes.forEach(function (n, i){
      var line = Core.dateLabelShort(n.date, lang()) + ' — ' + n.note;
      if (line.length > 62) line = line.slice(0, 60) + '…';
      x.fillText(line, W - 100, y3 + 116 + i * 62);
    });
  }

  x.textAlign = 'center'; x.fillStyle = '#9AA3B2'; x.font = '500 26px ' + FONT;
  x.fillText('سجل · دفتر الحصص والحسابات', W / 2, H - 46);
  return c;
}

function saveReportImage(sid, key){
  var c = reportCanvas(sid, key);
  c.toBlob(function (blob){
    if (!blob) return;
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'segel-report-' + key + '.png';
    document.body.appendChild(a); a.click();
    setTimeout(function (){ document.body.removeChild(a); URL.revokeObjectURL(url); }, 1500);
    toast(t('saved'));
  }, 'image/png');
}

function shareReportImage(sid, key){
  var c = reportCanvas(sid, key);
  c.toBlob(function (blob){
    if (!blob) return;
    var file = null;
    try { file = new File([blob], 'segel-report.png', { type: 'image/png' }); } catch (e){}
    if (file && navigator.canShare && navigator.canShare({ files: [file] })){
      navigator.share({ files: [file], title: t('month_report') }).catch(function (){ saveReportImage(sid, key); });
    } else {
      saveReportImage(sid, key);
      toast(t('saved'));
    }
  }, 'image/png');
}

/* ---------- routing ---------- */
function go(hash){ if (location.hash === hash) route(); else location.hash = hash; }

function route(){
  var h = (location.hash || '#/home').replace(/^#\/?/, '');
  var parts = h.split('/');
  if (parts[0] === 'student' && parts[1]){
    UI.tab = 'student'; UI.studentId = parts[1]; UI.seg = UI.seg || 'overview';
  } else {
    var tabs = ['home', 'lessons', 'students', 'calendar', 'follow', 'reports'];
    UI.tab = tabs.indexOf(parts[0]) >= 0 ? parts[0] : 'home';
    if (UI.tab !== 'student') UI.studentId = null;
  }
  renderAll();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

/* ---------- delegated events ---------- */
/* WhatsApp links: on Android the native side opens the app instead of the WebView. */
document.addEventListener('click', function (ev){
  var a = ev.target.closest ? ev.target.closest('a[href*="wa.me/"]') : null;
  if (!a) return;
  var m = /wa\.me\/(\d+)(?:\?text=([^&]*))?/.exec(a.getAttribute('href') || '');
  if (!m) return;
  var text = m[2] ? decodeURIComponent(m[2]) : '';
  if (waOpen(m[1], text)) ev.preventDefault();
}, true);

/* Any other off-app link (tel:, mailto:, http) also leaves the WebView on Android,
   so the app itself never gets replaced by a web page. */
document.addEventListener('click', function (ev){
  var a = ev.target.closest ? ev.target.closest('a[href]') : null;
  if (!a) return;
  var href = a.getAttribute('href') || '';
  if (!/^(https?:\/\/|tel:|mailto:|sms:)/i.test(href)) return;
  if (href.indexOf('wa.me/') >= 0) return;
  if (openExternal(href)) ev.preventDefault();
}, true);

document.addEventListener('click', function (ev){
  var closer = ev.target.closest('[data-sheet-close]');
  if (closer){ closeSheet(); return; }
  if (ev.target.id === 'scrim'){ closeSheet(); return; }
  var el = ev.target.closest('[data-act]');
  if (!el) return;
  var act = el.getAttribute('data-act');
  var id = el.getAttribute('data-id');

  switch (act){
    case 'tab': go('#/' + el.getAttribute('data-tab')); break;
    case 'back': history.length > 1 ? history.back() : go('#/students'); break;
    case 'open-student': go('#/student/' + id); break;
    case 'new-student': studentSheet(null); break;
    case 'edit-student': studentSheet(id || UI.studentId); break;
    case 'save-student': saveStudent(id || null); break;
    case 'new-lesson': lessonSheet(null); break;
    case 'lesson-for': lessonSheet(id); break;
    case 'save-lesson': saveLesson(); break;
    case 'new-payment': paymentSheet(null); break;
    case 'pay-for': paymentSheet(id); break;
    case 'quick-pay': paymentSheet(id); break;
    case 'save-payment': savePayment(); break;
    case 'fill-full': {
      var st = studentById($('#p-student', sheetEl).value);
      if (st){ var lg = Core.ledgerFor(st, ctx()); $('#p-amount', sheetEl).value = lg.outstanding > 0 ? lg.outstanding : 0; }
      break;
    }
    case 'remind': reminderSheet(id); break;
    case 'copy-reminder': {
      var txt = $('#r-text', sheetEl).value;
      Promise.resolve(copyText(txt)).then(function (ok){ toast(ok ? t('copied') : t('copied')); });
      break;
    }
    case 'seg': UI.seg = el.getAttribute('data-seg'); renderView(); renderTopbar(); break;
    case 'filter': UI.filter = el.getAttribute('data-f'); renderView(); break;
    case 'clear-q': UI.q = ''; renderView(); break;
    case 'grade-filter': gradeFilterSheet(); break;
    case 'sort': {
      UI.sort = UI.sort === 'status' ? 'name' : UI.sort === 'name' ? 'amount' : 'status';
      renderView(); break;
    }
    case 'pick-student': {
      ensureLessonState();
      var pid = el.getAttribute('data-id');
      var ix = UI.pick.indexOf(pid);
      if (ix >= 0) UI.pick.splice(ix, 1); else UI.pick.push(pid);
      renderView();
      break;
    }
    case 'log-quick': logQuick(); break;
    case 'lesson-prev': ensureLessonState(); UI.lessonKey = shiftMonth(UI.lessonKey, -1); renderView(); break;
    case 'lesson-next': ensureLessonState(); UI.lessonKey = shiftMonth(UI.lessonKey, 1); renderView(); break;
    case 'cal-prev': UI.calKey = shiftMonth(UI.calKey, -1); renderView(); break;
    case 'cal-next': UI.calKey = shiftMonth(UI.calKey, 1); renderView(); break;
    case 'cal-day': UI.calSel = el.getAttribute('data-date'); renderView(); break;
    case 'rep-prev': UI.reportKey = shiftMonth(UI.reportKey, -1); renderView(); break;
    case 'rep-next': UI.reportKey = shiftMonth(UI.reportKey, 1); renderView(); break;
    case 'open-reports': go('#/reports'); break;
    case 'open-follow': go('#/follow'); break;
    case 'add-slot': slotSheet(id); break;
    case 'save-slot': saveSlot(id); break;
    case 'del-slot': delSlot(id, el.getAttribute('data-slot')); break;
    case 'log-slot': logFromSlot(id); break;
    case 'ask-notif': askNotifications(); break;
    case 'edit-eval': evalSheet(id); break;
    case 'save-eval': saveEval(id); break;
    case 'clear-eval': clearEval(id); break;
    case 'cancel-sheet': closeSheet(); break;
    case 'toggle-evalnext': UI.evalNext = !UI.evalNext; renderView(); break;
    case 'month-report': monthReportSheet(id, Core.monthKeyOf(Core.today0())); break;
    case 'save-report': saveReportImage(id, Core.monthKeyOf(Core.today0())); break;
    case 'share-report': shareReportImage(id, Core.monthKeyOf(Core.today0())); break;
    case 'toggle-notify': {
      var cfg = notifCfg();
      cfg.enabled = !cfg.enabled;
      saveDB();
      if (cfg.enabled) askNotifications();
      renderView();
      syncReminders();
      break;
    }
    case 'settings': settingsSheet(); break;
    case 'save-settings': saveSettings(); break;
    case 'export-json': exportJSON(); break;
    case 'export-csv': exportCSV(); break;
    case 'import-json': importJSON(); break;
    case 'restore-folder': openRestoreFolder(); break;
    case 'restore-file': restoreFromFolder(el.getAttribute('data-uri')); break;
    case 'reset': {
      askConfirm({ title: t('reset_data'), body: t('reset_confirm'), ok: t('reset_data') }).then(function (yes){
        if (!yes) return;
        S = defaultDB(); saveDB(); UI.tab = 'home'; location.hash = '#/home'; renderAll();
      });
      break;
    }
    case 'waive': waiveSheet(id, el.getAttribute('data-key')); break;
    case 'do-waive': doWaive(id, el.getAttribute('data-key')); break;
    case 'archive': {
      var s = studentById(id);
      if (s){ s.archived = !s.archived; saveDB(); renderAll(); toast(t('saved')); }
      break;
    }
    case 'del-student': {
      var gone = studentById(id);
      askConfirm({
        title: t('del') + (gone ? ' — ' + gone.name : ''),
        body: t('confirm_del'), ok: t('del')
      }).then(function (yes){
        if (!yes) return;
        S.students = S.students.filter(function (x){ return x.id !== id; });
        S.lessons = S.lessons.filter(function (x){ return x.studentId !== id; });
        S.payments = S.payments.filter(function (x){ return x.studentId !== id; });
        saveDB();
        UI.studentId = null;
        toast(t('deleted'));
        go('#/students');
        renderAll();
      });
      break;
    }
    case 'del-lesson': {
      S.lessons = S.lessons.filter(function (x){ return x.id !== id; });
      saveDB(); toast(t('deleted')); renderAll(); break;
    }
    case 'del-payment': {
      S.payments = S.payments.filter(function (x){ return x.id !== id; });
      saveDB(); toast(t('deleted')); renderAll(); break;
    }
  }
});

document.addEventListener('change', function (ev){
  if (ev.target && ev.target.id === 'lq-date') UI.lessonDate = ev.target.value || todayStr();
});

document.addEventListener('click', function (ev){
  var st = ev.target.closest('#lq-status [data-st]');
  if (st){ UI.lessonStatus = st.getAttribute('data-st'); renderView(); }
}, true);

document.addEventListener('input', function (ev){
  if (ev.target && ev.target.id === 'q'){
    UI.q = ev.target.value;
    var sl = $('#sl');
    if (sl){ sl.innerHTML = studentsListHtml(); }
    var clr = document.querySelector('.search .clear');
    var wrap = ev.target.parentNode;
    if (UI.q && !clr){ wrap.insertAdjacentHTML('beforeend', '<button class="clear" data-act="clear-q">' + I.x + '</button>'); }
    if (!UI.q && clr && clr.parentNode) clr.parentNode.removeChild(clr);
  }
});

window.addEventListener('scroll', function (){
  var bar = $('#topbar');
  if (bar) bar.classList.toggle('scrolled', window.scrollY > 4);
}, { passive: true });

function shiftMonth(key, delta){
  var p = Core.parseMonthKey(key || Core.monthKeyOf(Core.today0()));
  var d = new Date(p.y, p.m + delta, 1);
  return Core.monthKeyOf(d);
}

function gradeFilterSheet(){
  var grades = [];
  S.students.forEach(function (s){ if (s.grade && grades.indexOf(s.grade) < 0) grades.push(s.grade); });
  grades.sort();
  var body = '<div class="chipwrap">' +
    '<button type="button" class="chip ' + (!UI.grade ? 'on' : '') + '" data-act="pick-grade" data-v="">' + esc(t('all_grades')) + '</button>' +
    grades.map(function (g){
      return '<button type="button" class="chip ' + (UI.grade === g ? 'on' : '') + '" data-act="pick-grade" data-v="' + esc(g) + '">' + esc(g) + '</button>';
    }).join('') + '</div>';
  var el = openSheet({ title: t('grade_filter'), body: body });
  el.addEventListener('click', function (ev){
    var b = ev.target.closest('[data-act="pick-grade"]');
    if (!b) return;
    UI.grade = b.getAttribute('data-v');
    closeSheet(); renderView();
  });
}

/* ---------- boot ---------- */
function boot(){
  S = loadDB();
  if (!location.hash) location.hash = '#/home';
  route();
  if ('serviceWorker' in navigator){
    window.addEventListener('load', function (){
      navigator.serviceWorker.register('sw.js').catch(function (){});
    });
  }
  // keep dates honest if the app stays open past midnight
  setInterval(function (){
    if (document.hidden) return;
    var cur = todayStr();
    if (window.__day !== cur){ window.__day = cur; renderAll(); }
  }, 60000);
  window.__day = todayStr();
  if (typeof syncReminders === 'function'){
    setTimeout(syncReminders, 1500);
    setInterval(function (){ if (!document.hidden) checkDueReminders(); }, 30000);
    document.addEventListener('visibilitychange', function (){
      if (!document.hidden){ checkDueReminders(); syncNativeSchedule(); }
    });
  }
}
document.addEventListener('DOMContentLoaded', boot);
