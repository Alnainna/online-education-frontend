<template>
  <div id="app">
    <nav style="background: #333; padding: 15px 30px; color: white; display: flex; justify-content: space-between;">
      <div style="font-size: 20px; font-weight: bold;">
        <router-link to="/" style="color: white; text-decoration: none;">OnlineEducationPlatform</router-link>
      </div>
      <ul style="display: flex; gap: 20px; list-style: none;">
        <li><router-link to="/" style="color: white; text-decoration: none;">Home</router-link></li>
        <li><router-link to="/users" style="color: white; text-decoration: none;">Users</router-link></li>
        <li><router-link to="/add-user" style="color: white; text-decoration: none;">Add User</router-link></li>
      </ul>
    </nav>
    <main style="padding: 20px; background: #f5f5f5; min-height: calc(100vh - 60px);">
      <router-view />
    </main>
  </div>
</template>

<script>
export default { name: 'App' }
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Arial, sans-serif; background: #f5f5f5; }
</style>
