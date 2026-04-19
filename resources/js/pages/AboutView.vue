<template>
  <div class="home">
    <header class="hero">
      <h1>Welcome to My App</h1>
      <p>A simple static homepage built with Vue</p>
    </header>

    <main class="content">
      <section class="card">
        <h2>About</h2>
        <p>
          This is a static home page example. You can customize it with your
          own content, components, and styles.
        </p>
      </section>

      <section class="card">
        <h2>Features</h2>
        <ul>
          <li>Clean layout</li>
          <li>Responsive design ready</li>
          <li>Easy to extend</li>
        </ul>
      </section>

      <section class="card">
        <h2>Get Started</h2>
        <p>Edit this file to build your landing page or dashboard home view.</p>
      </section>
    </main>

    <footer class="footer">
      <p>© {{ new Date().getFullYear() }} My App. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
// Static page - no logic needed
</script>

<style scoped>
.home {
  font-family: Arial, sans-serif;
  color: #333;
  padding: 20px;
}

.hero {
  text-align: center;
  padding: 60px 20px;
  background: #f5f7ff;
  border-radius: 12px;
  margin-bottom: 20px;
}

.hero h1 {
  margin: 0;
  font-size: 2.5rem;
}

.hero p {
  margin-top: 10px;
  color: #666;
}

.content {
  display: grid;
  gap: 15px;
}

.card {
  background: #ffffff;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #eee;
}

.card h2 {
  margin-top: 0;
}

.footer {
  text-align: center;
  margin-top: 40px;
  font-size: 0.9rem;
  color: #888;
}
</style>