/* ============ Content packs ============
   Extra lessons, tests and videos register themselves here.
   Load order: after data_lessons.js / videos2.js, before app.js. */
const EXTRA_TESTS = [];
/* writing practice: lesson key -> glyphs or short words the child traces with a finger */
const TRACE = {};
function addLessons(rows){
  rows.forEach(r=>{
    LESSON_ROWS.push(r);
    LESSONS[r[0]] = {key:r[0], grade:r[1], subject:r[2], title:{de:r[3], ru:r[4], en:r[5]}};
  });
}
function addTests(list){ list.forEach(x=>EXTRA_TESTS.push(x)); }
