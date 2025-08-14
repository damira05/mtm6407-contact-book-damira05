<template>
  <div class="container py-4">
    <header class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <h1 class="m-0">Contact Book</h1>
      <nav class="d-flex gap-2">
        <RouterLink to="/" class="btn btn-outline-primary">All Contacts</RouterLink>
        <RouterLink to="/add" class="btn btn-primary">Add Contact</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>


