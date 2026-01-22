<template>
  <header class="topbar">
    <nav class="nav">
      <RouterLink to="/">Dashboard</RouterLink>
      <RouterLink to="/tasks">Tasks</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>
  </header>

  <main class="container">
    <RouterView />
  </main>
</template>

<style scoped>
.topbar { padding: 16px; border-bottom: 1px solid #ddd; }
.nav { display: flex; gap: 12px; }
.container { max-width: 900px; margin: 0 auto; padding: 16px; }
</style>