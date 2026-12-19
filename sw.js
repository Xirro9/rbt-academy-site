const version='58f580344166', files=["index.html","manifest.webmanifest","icon.svg","ts-fsrs-license.txt","lucide-license.txt","assets/index-BS-AjvGY.js","assets/Cards-CZPw8Wqk.js","assets/Demonstration-Bt6osnIT.js","assets/Exams-Bb7JsaeH.js","assets/Explorer-CfA7_zZo.js","assets/Labs-BJss3_l8.js","assets/Labs-gW6oIswE.js","assets/Library-CfzkYUNU.js","assets/Programs-B9mF0_Jy.js","assets/Reader-BN7Fw-Cd.js","assets/Reader-DjNExG2r.js","assets/Reference-7tKL1w-N.js","assets/Reference-CFpwqzLW.js","assets/Settings-MHhA1YAl.js","assets/Studio-Awhl0xIT.js","assets/check-D997C7DB.js","assets/constants-BFd8TK4z-DlrzGcdf.js","assets/course-44ySDd4P.js","assets/engine-DTzi2Q_l.js","assets/flag-CKAl5RU5.js","assets/fsrs-3-DtNHnPCP.js","assets/fsrs-4-DJ6_oCwV.js","assets/fsrs-4dot5-CrcdsR2b.js","assets/fsrs-5-ZxoTscC2.js","assets/fsrs-6-BmrsSftv.js","assets/fsrs-6-CsW_0HyY-CtHn95Fc.js","assets/fsrs-7-DBzpir4V.js","assets/ghost-CqoifLHu.js","assets/jsx-runtime-z5FP0e6t.js","assets/model-guWV5hRl.js","assets/preload-helper-R788qrqa.js","assets/rotate-ccw-Dnpi74ac.js","assets/schema-BcQtDzN0-B4Zg4-Dh.js","assets/search-BH16krMF.js","assets/shared-BKCkyP41.js","assets/study-CBgGlxsl.js","assets/traces-CkogYJfV.js","assets/undo-2-mF_k4oF3.js","assets/x-BylnBlR6.js","assets/Demonstration-DJWdtNrG.css","assets/Exams-5NInoBeS.css","assets/Labs-Bl46pW0C.css","assets/Origami-crane-Cd5kS2tz.jpg","assets/Programs-lsJpRHO5.css","assets/Reader-D8QCAiv0.css","assets/Settings-Dq9xEF7A.css","assets/Skinner_box_scheme_01-Dd0iQWBw.png","assets/index-BvBiJ0TL.css"];
const prefix = "rbt:" + self.registration.scope;
const name = prefix + version;
self.addEventListener("install", (event) =>
	event.waitUntil(caches.open(name).then((cache) => cache.addAll(files))),
);
self.addEventListener("activate", (event) =>
	event.waitUntil(
		(async () => {
			for (const key of await caches.keys())
				if (key.startsWith(prefix) && key !== name) await caches.delete(key);
			await self.clients.claim();
		})(),
	),
);
self.addEventListener("fetch", (event) => {
	const url = new URL(event.request.url);
	if (url.origin !== location.origin || event.request.method !== "GET") return;
	url.hash = "";
	url.search = "";
	const path = url.href.slice(self.registration.scope.length) || "index.html";
	if (!files.includes(path)) return;
	event.respondWith(
		caches
			.open(name)
			.then(async (cache) => (await cache.match(path)) || fetch(event.request)),
	);
});
