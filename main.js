const $menuButton = document.querySelector('.menu-button')
const $menuButtonIcon = document.querySelector('.menu-button-icon')

const toggleMenu = () => {
  $menuButtonIcon.classList.toggle('ph-list-magnifying-glass')
  $menuButtonIcon.classList.toggle('ph-x')
}

$menuButton.addEventListener('click', toggleMenu)
