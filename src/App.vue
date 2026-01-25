<template>
  <div class="shell">
    <aside class="side">
      <div class="brand">
        <div class="logo">GP</div>
        <div class="brandText">
          <div class="brandTitle">Grocery Planner</div>
        </div>
      </div>

      <nav class="menu">
        <RouterLink to="/summary" class="mItem" active-class="mActive" exact-active-class="mActive">
          <span class="mDot"></span>
          <span>Summary</span>
        </RouterLink>

        <RouterLink to="/groceries" class="mItem" active-class="mActive">
          <span class="mDot"></span>
          <span>Groceries</span>
        </RouterLink>
      </nav>
    </aside>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;
  background: #f6f7fb;
}

.side {
  background: #f1f5f9; /* svijetlosivo */
  color: #0f172a;
  padding: 18px;
  display: grid;
  grid-template-rows: auto 1fr; /* bez footera */
  border-right: 1px solid #e5e7eb;
}

.brand {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 10px 8px 16px;
}

.logo {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: #2563eb;
  color: white;
  font-weight: 900;
  letter-spacing: 0.5px;
}

.brandTitle {
  font-size: 16px;
  font-weight: 900;
}

.menu {
  display: grid;
  gap: 10px;
  padding-top: 8px;
}

.mItem {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #0f172a;
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 14px;
  background: white;
  border: 1px solid #e5e7eb;
}

.mItem:hover {
  background: #eef2ff;
}

.mDot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #94a3b8;
}

.mActive {
  background: #dbeafe;
  border: 1px solid #93c5fd;
}

.mActive .mDot {
  background: #2563eb;
}

.main {
  padding: 22px;
}

@media (max-width: 900px) {
  .shell {
    grid-template-columns: 1fr;
  }
}
</style>