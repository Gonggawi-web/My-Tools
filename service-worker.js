// นี่คือ Service Worker ที่ง่ายที่สุด
// มันแค่ติดตั้งตัวเองและรอทำงาน (ยังไม่ทำอะไรเป็นพิเศษ)
self.addEventListener('install', (event) => {
  console.log('Service Worker installing.');
});

self.addEventListener('fetch', (event) => {
  // ตอนนี้ยังไม่ทำอะไรกับการ fetch
});