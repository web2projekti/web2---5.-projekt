POKRETANJE PROJEKTA

1) Instalacija paketa:
   npm install

2) Pokretanje u development modu:
   npm run dev

3) Otvoriti u pregledniku:
   http://localhost:5173

Preporučena verzija Node.js: 22 LTS (ili 20.19+)
(Napomena: komande pokretati u root folderu projekta gdje je package.json)


VUE3 SPA projekt - prva faza

1) interpolation/one-way binding - Da
   - src/views/DashboardView.vue ({{ title }}, {{ total }}, {{ done }}, {{ progress }})
   - src/views/TasksView.vue ({{ store.completedCount }}, {{ store.remainingCount }})

2) two-way binding (v-model) - Da
   - src/components/TaskForm.vue (v-model="title")
   - src/views/TasksView.vue (v-model="search", v-model="showOnlyOpen")

3) methods - Da
   - src/views/TasksView.vue (addTask, toggleTask, removeTask)
   - src/components/TaskForm.vue (submit)
   - src/views/TaskDetailsView.vue (toggle, remove)

4) computed properties - Da
   - src/views/DashboardView.vue (total, done, progress)
   - src/views/TasksView.vue (filteredTasks)
   - src/views/TaskDetailsView.vue (taskId, task)

5) scoped style - Da
   - src/components/TaskItem.vue (<style scoped>)
   - src/components/TaskForm.vue (<style scoped>)
   - src/views/AboutView.vue / NotFoundView.vue

6) lifecycle hook - Da (mounted)
   - src/views/DashboardView.vue (mounted -> fetchTasks)
   - src/views/TasksView.vue (mounted -> fetchTasks)
   - src/views/TaskDetailsView.vue (mounted -> fetchTasks kad se otvara direktno)

7) routing (više stranica) + bookmarkable + 404 - Da
   - src/router/index.js
     /, /tasks, /tasks/:id, /about
     catch-all 404: /:catchAll(.*) -> NotFoundView

8) komponente - Da (barem dvije)
   - Stateless + props: src/components/TaskItem.vue (prima prop task)
   - Stateful: src/components/TaskForm.vue (lokalno stanje + v-model)

9) emit event - Da
   - src/components/TaskItem.vue emits: toggle, remove
   - src/components/TaskForm.vue emits: add

10) store (Pinia) - Da
   - src/stores/tasks.js (state, getters, actions)

11) asinkroni dohvat podataka - Da
   - public/mock/tasks.json (mock backend)
   - src/stores/tasks.js (fetchTasks() -> fetch("/mock/tasks.json"))
