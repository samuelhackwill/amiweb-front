<template>
  <div class="flex min-h-screen flex-col">
    <header class="border-b border-gray-200">
      <nav class="mx-auto flex max-w-5xl gap-6 px-4 py-4">
        <NuxtLink to="/" class="font-semibold"> Accueil </NuxtLink>
        <NuxtLink to="/projet"> Projets </NuxtLink>
        <NuxtLink to="/collaborateurs"> Collaborateurs </NuxtLink>
      </nav>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <slot />
    </main>
  </div>
</template>
