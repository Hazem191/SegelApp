/* حسابتي — core business logic (no DOM). Usable from the app and from node tests. */
var Core = (function () {
  'use strict';
  var DAY = 86400000;

  var AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var EN_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var AR_DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  function pad(n){ return (n < 10 ? '0' : '') + n; }

  function parseYMD(s){
    if (s instanceof Date) return new Date(s.getFullYear(), s.getMonth(), s.getDate());
    var p = String(s || '').split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2] || 1));
  }
  function ymd(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today0(now){ var d = now || new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function daysBetween(a, b){ return Math.round((b.getTime() - a.getTime()) / DAY); }
  function monthKeyOf(d){ return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
  function parseMonthKey(k){ var p = String(k).split('-'); return { y: Number(p[0]), m: Number(p[1]) - 1 }; }
  function monthLabel(key, lang){
    var p = parseMonthKey(key);
    return (lang === 'en' ? EN_MONTHS : AR_MONTHS)[p.m] + ' ' + p.y;
  }
  function monthLabelShort(key, lang){
    var p = parseMonthKey(key);
    return (lang === 'en' ? EN_MONTHS : AR_MONTHS)[p.m];
  }
  function dateLabel(d, lang){
    var dt = parseYMD(d);
    return dt.getDate() + ' ' + (lang === 'en' ? EN_MONTHS : AR_MONTHS)[dt.getMonth()] + ' ' + dt.getFullYear();
  }
  function dateLabelShort(d, lang){
    var dt = parseYMD(d);
    return dt.getDate() + ' ' + (lang === 'en' ? EN_MONTHS : AR_MONTHS)[dt.getMonth()];
  }
  function dayName(d, lang){ return (lang === 'en' ? EN_DAYS : AR_DAYS)[parseYMD(d).getDay()]; }
  function daysInMonth(y, m){ return new Date(y, m + 1, 0).getDate(); }

  function dueDateOfMonth(y, m, dueDay){
    var dim = daysInMonth(y, m);
    var day = Math.min(Math.max(Number(dueDay) || 1, 1), dim);
    return new Date(y, m, day);
  }

  // The day a student's account starts: startDate (YYYY-MM-DD), else createdAt, else today.
  function startDayOf(student, ctx){
    var v = student.startDate, d = null;
    if (v) d = parseYMD(v);
    else if (student.createdAt){
      var c = student.createdAt;
      d = (typeof c === 'number') ? new Date(c) : (String(c).indexOf('T') > 0 ? new Date(c) : parseYMD(c));
    }
    if (!d || isNaN(d.getTime())) d = today0((ctx && ctx.today) || null);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function fmtMoney(n){
    var v = Math.round((Number(n) || 0) * 100) / 100;
    var neg = v < 0; v = Math.abs(v);
    var s = v % 1 === 0 ? String(v) : v.toFixed(2);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }

  /* ---------- charges ---------- */
  // One charge per billable item: an attended lesson (per-lesson mode) or a month (monthly mode).
  function chargesFor(student, ctx){
    var today = ctx.today || today0();
    var settings = ctx.settings || {};
    var lessons = ctx.lessons || [];
    var out = [];
    if (student.mode === 'month'){
      var fee = Number(student.fee) || 0;
      var start = startDayOf(student, ctx);
      var waived = {};
      (student.waivedMonths || []).forEach(function (k){ waived[k] = 1; });
      var y = start.getFullYear(), m = start.getMonth();
      var guard = 0;
      while ((y < today.getFullYear() || (y === today.getFullYear() && m <= today.getMonth())) && guard < 600){
        guard++;
        var key = y + '-' + pad(m + 1);
        if (!waived[key] && fee > 0){
          // The due day can fall before the student started (due day 1, started on the 23rd):
          // the first charge is never dated before the start date.
          var due = dueDateOfMonth(y, m, student.dueDay || settings.dueDay || 1);
          if (due < start) due = start;
          out.push({
            id: 'm:' + student.id + ':' + key,
            kind: 'month', key: key,
            date: due,
            amount: fee
          });
        }
        m++; if (m > 11){ m = 0; y++; }
      }
    } else {
      var fee2 = Number(student.fee) || 0;
      lessons.forEach(function (l){
        if (l.studentId !== student.id || l.status !== 'attended') return;
        var amt = (l.amount === 0 || l.amount) ? Number(l.amount) : fee2;
        if (!amt) return;
        out.push({
          id: 'l:' + l.id, kind: 'lesson', lessonId: l.id,
          date: parseYMD(l.date), amount: amt, note: l.note || ''
        });
      });
    }
    out.sort(function (a, b){ return a.date - b.date; });
    return out;
  }

  /* ---------- ledger: FIFO allocation of payments to charges ---------- */
  function ledgerFor(student, ctx){
    var settings = ctx.settings || {};
    var today = ctx.today || today0();
    var payments = (ctx.payments || []).filter(function (p){ return p.studentId === student.id; })
      .slice().sort(function (a, b){ return parseYMD(a.date) - parseYMD(b.date); });

    var charges = chargesFor(student, ctx);
    var paidTotal = 0;
    payments.forEach(function (p){ paidTotal += Number(p.amount) || 0; });

    var pool = paidTotal;
    var firstUnpaid = null;
    var chargedTotal = 0;
    charges.forEach(function (c){
      chargedTotal += c.amount;
      if (pool >= c.amount - 0.005){
        pool -= c.amount;
        c.paid = c.amount;
        c.open = 0;
      } else {
        c.paid = pool;
        c.open = c.amount - pool;
        pool = 0;
        if (!firstUnpaid) firstUnpaid = c;
      }
    });

    var outstanding = Math.max(0, Math.round((chargedTotal - paidTotal) * 100) / 100);
    var credit = Math.max(0, Math.round((paidTotal - chargedTotal) * 100) / 100);

    var graceDays = Math.max(0, Number(settings.lateDays) || 0);
    var daysSinceDue = 0, isLate = false, lateDays = 0;
    if (firstUnpaid){
      daysSinceDue = Math.max(0, daysBetween(firstUnpaid.date, today));
      lateDays = daysSinceDue - graceDays;
      isLate = lateDays > 0;
    }
    var status = outstanding <= 0 ? 'paid' : (isLate ? 'late' : 'due');

    var lastPayment = payments.length ? payments[payments.length - 1] : null;

    return {
      charges: charges,
      payments: payments,
      charged: Math.round(chargedTotal * 100) / 100,
      paid: Math.round(paidTotal * 100) / 100,
      outstanding: outstanding,
      credit: credit,
      status: status,
      firstUnpaid: firstUnpaid,
      daysSinceDue: daysSinceDue,
      lateDays: lateDays,
      graceDays: graceDays,
      lastPayment: lastPayment,
      nextDue: firstUnpaid ? firstUnpaid.date : null
    };
  }

  /* ---------- aggregate ---------- */
  function summarize(students, ctx){
    var today = ctx.today || today0();
    var mk = monthKeyOf(today);
    var rows = students.map(function (s){
      var lg = ledgerFor(s, ctx);
      lg.student = s;
      return lg;
    });
    var active = rows.filter(function (r){ return !r.student.archived; });

    var collectedThisMonth = 0, collectedToday = 0;
    (ctx.payments || []).forEach(function (p){
      if (monthKeyOf(parseYMD(p.date)) === mk) collectedThisMonth += Number(p.amount) || 0;
      if (p.date === ymd(today)) collectedToday += Number(p.amount) || 0;
    });
    var expectedThisMonth = 0;
    active.forEach(function (r){
      r.charges.forEach(function (c){ if (monthKeyOf(c.date) === mk) expectedThisMonth += c.amount; });
    });

    var counts = { total: active.length, paid: 0, due: 0, late: 0 };
    var outstandingTotal = 0, creditTotal = 0;
    active.forEach(function (r){
      if (r.status === 'paid') counts.paid++;
      else if (r.status === 'late') counts.late++;
      else counts.due++;
      outstandingTotal += r.outstanding;
      creditTotal += r.credit;
    });

    return {
      rows: rows,
      active: active,
      counts: counts,
      collectedThisMonth: Math.round(collectedThisMonth * 100) / 100,
      collectedToday: Math.round(collectedToday * 100) / 100,
      expectedThisMonth: Math.round(expectedThisMonth * 100) / 100,
      outstandingTotal: Math.round(outstandingTotal * 100) / 100,
      creditTotal: Math.round(creditTotal * 100) / 100,
      monthKey: mk
    };
  }

  function lateList(students, ctx){
    var sum = summarize(students, ctx);
    return sum.active.filter(function (r){ return r.status === 'late'; })
      .sort(function (a, b){ return b.daysSinceDue - a.daysSinceDue; });
  }

  /* ---------- monthly report ---------- */
  function monthlyReport(students, ctx, key){
    var k = key || monthKeyOf(ctx.today || today0());
    var out = [];
    students.forEach(function (s){
      var lg = ledgerFor(s, ctx);
      var expected = 0, lessonsCount = 0;
      lg.charges.forEach(function (c){ if (monthKeyOf(c.date) === k) expected += c.amount; });
      (ctx.lessons || []).forEach(function (l){
        if (l.studentId === s.id && l.status === 'attended' && monthKeyOf(parseYMD(l.date)) === k) lessonsCount++;
      });
      var paidInMonth = 0;
      lg.payments.forEach(function (p){ if (monthKeyOf(parseYMD(p.date)) === k) paidInMonth += Number(p.amount) || 0; });
      if (expected === 0 && paidInMonth === 0 && lessonsCount === 0 && !lg.outstanding) return;
      out.push({
        student: s,
        expected: Math.round(expected * 100) / 100,
        paidInMonth: Math.round(paidInMonth * 100) / 100,
        lessons: lessonsCount,
        outstanding: lg.outstanding,
        status: lg.status
      });
    });
    out.sort(function (a, b){ return (b.expected - a.expected) || a.student.name.localeCompare(b.student.name); });
    var totals = out.reduce(function (t, r){
      t.expected += r.expected; t.paidInMonth += r.paidInMonth; t.outstanding += r.outstanding; t.lessons += r.lessons;
      return t;
    }, { expected: 0, paidInMonth: 0, outstanding: 0, lessons: 0 });
    return { key: k, rows: out, totals: totals };
  }

  /* ---------- calendar of due & paid events ---------- */
  function calendarEvents(students, ctx, key){
    var map = {};
    function push(dateStr, ev){ (map[dateStr] = map[dateStr] || []).push(ev); }
    students.forEach(function (s){
      if (s.archived) return;
      // the day the student's account starts, so the calendar shows the start even before money is due
      var sd = startDayOf(s, ctx);
      if (monthKeyOf(sd) === key){
        push(ymd(sd), { studentId: s.id, name: s.name, kind: 'start', state: 'start', amount: 0, open: 0, paid: 0 });
      }
      var lg = ledgerFor(s, ctx);
      lg.charges.forEach(function (c){
        var ds = ymd(c.date);
        if (monthKeyOf(c.date) !== key) return;
        push(ds, {
          studentId: s.id, name: s.name, amount: c.amount,
          open: c.open, paid: c.paid, kind: 'charge', chargeKind: c.kind,
          state: c.open <= 0.005 ? 'paid' : (lg.status === 'late' && c === lg.firstUnpaid ? 'late' : 'due')
        });
      });
      lg.payments.forEach(function (p){
        var d = parseYMD(p.date);
        if (monthKeyOf(d) !== key) return;
        push(ymd(d), { studentId: s.id, name: s.name, amount: Number(p.amount) || 0, kind: 'payment', state: 'paid' });
      });
    });
    return map;
  }

  /* ---------- reminder message ---------- */
  function reminderText(student, ledger, settings, lang){
    var cur = settings.currency || (lang === 'en' ? 'EGP' : 'ج.م');
    var amount = fmtMoney(ledger.outstanding);
    var monthName = '';
    if (ledger.firstUnpaid){
      monthName = ledger.firstUnpaid.kind === 'month'
        ? monthLabel(ledger.firstUnpaid.key, lang)
        : dateLabel(ymd(ledger.firstUnpaid.date), lang);
    }
    if (lang === 'en'){
      return 'Hello, I hope you are well. A gentle reminder about ' + student.name + "'s lessons: the remaining balance is " + amount + ' ' + cur +
        (monthName ? ' (' + monthName + ')' : '') + '. Thank you for your cooperation.';
    }
    return 'السلام عليكم، أتمنى تكونوا بخير.\nتذكير ودّي بخصوص حصص ' + student.name + ': المتبقي ' + amount + ' ' + cur +
      (monthName ? ' عن ' + monthName : '') + '.\nشكراً لتعاونكم.';
  }


  /* ---------- weekly schedule & reminders ---------- */
  function parseHM(t){
    var p = String(t || '00:00').split(':');
    return { h: Math.min(23, Math.max(0, Number(p[0]) || 0)), m: Math.min(59, Math.max(0, Number(p[1]) || 0)) };
  }
  function hmLabel(t, lang){
    var hm = parseHM(t);
    var h = hm.h % 12; if (h === 0) h = 12;
    var mm = (hm.m < 10 ? '0' : '') + hm.m;
    var ap = hm.h < 12 ? (lang === 'en' ? 'AM' : 'ص') : (lang === 'en' ? 'PM' : 'م');
    return h + ':' + mm + ' ' + ap;
  }
  // slots of one student that fall on a given date
  function slotsOn(student, dateStr){
    var d = parseYMD(dateStr);
    var wd = d.getDay();
    return (student.schedule || []).filter(function (sl){ return Number(sl.day) === wd; })
      .map(function (sl){
        var hm = parseHM(sl.time);
        return {
          slotId: sl.id, studentId: student.id, name: student.name,
          time: sl.time, dur: Math.max(15, Number(sl.dur) || 60),
          at: new Date(d.getFullYear(), d.getMonth(), d.getDate(), hm.h, hm.m, 0)
        };
      })
      .sort(function (a, b){ return a.at - b.at; });
  }
  function todaySlots(students, ctx, dateStr){
    var date = dateStr || ymd(ctx.today || today0());
    var out = [];
    (students || []).forEach(function (s){
      if (s.archived) return;
      slotsOn(s, date).forEach(function (slot){
        var logged = (ctx.lessons || []).some(function (l){
          return l.studentId === s.id && l.date === date && l.status === 'attended';
        });
        slot.logged = logged;
        out.push(slot);
      });
    });
    out.sort(function (a, b){ return a.at - b.at; });
    return out;
  }
  // every reminder that should fire in the next `days` days
  function upcomingReminders(students, settings, from, days){
    var cfg = (settings && settings.notify) || {};
    var beforeMin = Math.max(0, Number(cfg.beforeMin == null ? 10 : cfg.beforeMin));
    var start = from || today0();
    var out = [];
    for (var i = 0; i < (days || 8); i++){
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      var ds = ymd(d);
      (students || []).forEach(function (s){
        if (s.archived) return;
        if (s.notify === false) return;
        slotsOn(s, ds).forEach(function (slot){
          var mins = (s.notifyBefore == null ? beforeMin : Math.max(0, Number(s.notifyBefore)));
          out.push({
            id: s.id + ':' + slot.slotId + ':' + ds + ':before',
            kind: 'before', studentId: s.id, name: s.name, at: new Date(slot.at.getTime() - mins * 60000),
            lessonAt: slot.at, time: slot.time, dur: slot.dur, date: ds
          });
          if (cfg.atTime !== false){
            out.push({
              id: s.id + ':' + slot.slotId + ':' + ds + ':start',
              kind: 'start', studentId: s.id, name: s.name, at: slot.at,
              lessonAt: slot.at, time: slot.time, dur: slot.dur, date: ds
            });
          }
        });
      });
    }
    out.sort(function (a, b){ return a.at - b.at; });
    return out;
  }
  function weekSlots(students){
    var out = [];
    (students || []).forEach(function (s){
      if (s.archived) return;
      (s.schedule || []).forEach(function (sl){
        out.push({ studentId: s.id, name: s.name, day: Number(sl.day), time: sl.time, dur: Number(sl.dur) || 60, slotId: sl.id });
      });
    });
    out.sort(function (a, b){ return (a.day - b.day) || (parseHM(a.time).h * 60 + parseHM(a.time).m) - (parseHM(b.time).h * 60 + parseHM(b.time).m); });
    return out;
  }

  return {
    DAY: DAY,
    AR_MONTHS: AR_MONTHS, EN_MONTHS: EN_MONTHS, AR_DAYS: AR_DAYS, EN_DAYS: EN_DAYS,
    pad: pad, parseYMD: parseYMD, ymd: ymd, today0: today0, addDays: addDays, daysBetween: daysBetween,
    monthKeyOf: monthKeyOf, parseMonthKey: parseMonthKey, monthLabel: monthLabel, monthLabelShort: monthLabelShort,
    dateLabel: dateLabel, dateLabelShort: dateLabelShort, dayName: dayName, daysInMonth: daysInMonth,
    dueDateOfMonth: dueDateOfMonth, fmtMoney: fmtMoney,
    chargesFor: chargesFor, ledgerFor: ledgerFor, summarize: summarize, lateList: lateList,
    monthlyReport: monthlyReport, calendarEvents: calendarEvents, reminderText: reminderText,
    parseHM: parseHM, hmLabel: hmLabel, slotsOn: slotsOn, todaySlots: todaySlots,
    upcomingReminders: upcomingReminders, weekSlots: weekSlots
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = Core;
