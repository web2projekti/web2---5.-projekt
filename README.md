URL app na Renderu: https://web2-5-projekt.onrender.com

interpolation / one-way binding — Da, src/views/GroceriesView.vue (stat kartice i prikazi podataka u templateu: Total/Bought/Remaining + progress prikaz)

two-way binding — Da, src/views/GroceriesView.vue (v-model na search, category, showOnlyRemaining)

methods — Da, src/views/GroceriesView.vue (methods: addItem, toggle, remove, clearFilters)

computed properties — Da, src/views/GroceriesView.vue (computed: store, filteredItems, progress)

barem jedan scoped style — Da, src/App.vue (<style scoped>), također src/views/GroceriesView.vue (<style scoped>)

lifecycle hook — Da, src/views/GroceriesView.vue (mounted() → poziva fetchGroceries())

routing (više stranica) — Da, src/router/index.js (rute: /, /groceries, /groceries/:id, catchAll)

bookmarkable linkovi (radi moj-web.com/stranica) — Da, src/router/index.js (createWebHistory), + Render Redirect/Rewrites:

dinamičko usmjeravanje + 404 ("catch all") — Da, src/router/index.js (/groceries/:id + /:catchAll(.*)), src/views/NotFoundView.vue

(barem) dvije komponente — Da, src/views/GroceriesView.vue (koristi GroceryForm i GroceryItem)

komponenta bez stanja (props) — Da, src/components/GroceryItem.vue (prima props: item i samo prikazuje podatke)

komponenta sa stanjem — Da, src/views/GroceriesView.vue (data(): search, category, showOnlyRemaining)

emit event iz komponente — Da, src/components/GroceryForm.vue (emit add), src/components/GroceryItem.vue (emit toggle, remove)

store (Pinia) — Da, src/stores/groceries.js (Pinia store), koristi se u src/views/GroceriesView.vue (useGroceriesStore())

asinkroni dohvat podataka — Da, src/stores/groceries.js (fetchGroceries async), poziva se u src/views/GroceriesView.vue (mounted())

lazy loading — Da, src/router/index.js (rute koriste () => import(...))



