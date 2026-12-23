import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ingredients } from '../src/data/catalogue.js'
import { compterFiltres, creerFiltres, filtrerIngredients, MAX_CALORIES } from '../src/utils/filtresIngredients.js'
import { rechercherIngredients } from '../src/utils/rechercheIngredients.js'

const exemples = [
  { nom: 'Fraise', categorie: 'Fruit', kcalPour100g: 38, tags: ['Végétarien', 'Végane'] },
  { nom: 'Carotte', categorie: 'Légume', kcalPour100g: 42, tags: ['Végétarien', 'Végane'] },
  { nom: 'Mozzarella', categorie: 'Fromage', kcalPour100g: 256, tags: ['Végétarien'] },
]

function noms (criteres) {
  const filtres = { ...creerFiltres(), ...criteres }
  return filtrerIngredients(exemples, filtres).map(ingredient => ingredient.nom)
}

test('Le catalogue complet est visible au départ et les calories sont renseignées', () => {
  assert.deepEqual(filtrerIngredients(ingredients, creerFiltres()), ingredients)
  for (const ingredient of ingredients) {
    assert.ok(Number.isFinite(ingredient.kcalPour100g) && ingredient.kcalPour100g > 0)
  }
})

test('Les deux catégories réunissent fruits et légumes en conservant leur ordre', () => {
  assert.deepEqual(noms({ categories: ['Légume'] }), ['Carotte'])
  assert.deepEqual(noms({ categories: ['Fruit', 'Légume'] }), ['Fraise', 'Carotte'])
})

test('Les tags cochés doivent tous être présents', () => {
  assert.deepEqual(noms({ tags: ['Végétarien'] }), ['Fraise', 'Carotte', 'Mozzarella'])
  assert.deepEqual(noms({ tags: ['Végétarien', 'Végane'] }), ['Fraise', 'Carotte'])
})

test('Le plafond est inclusif et zéro reste une limite valide', () => {
  assert.deepEqual(noms({ caloriesMax: 0 }), [])
  assert.deepEqual(noms({ caloriesMax: 38 }), ['Fraise'])
  assert.deepEqual(noms({ caloriesMax: 42 }), ['Fraise', 'Carotte'])
})

test('Catégorie, tags et calories se combinent sur la liste fournie', () => {
  const filtres = { categories: ['Fruit'], tags: ['Végane'], caloriesMax: 40 }
  assert.deepEqual(noms(filtres), ['Fraise'])
  assert.deepEqual(filtrerIngredients(exemples.slice(1), filtres), [])
  assert.deepEqual(noms({ ...filtres, categories: ['Légume'] }), [])
})

test('Réinitialiser efface chaque critère et remet le compteur à zéro', () => {
  const filtres = creerFiltres()
  filtres.tags.push('Végane')
  filtres.categories.push('Fruit', 'Légume')
  filtres.caloriesMax = 50
  assert.equal(compterFiltres(filtres), 4)
  assert.equal(compterFiltres(creerFiltres()), 0)
  assert.equal(creerFiltres().caloriesMax, MAX_CALORIES)
})

test('Réinitialiser les filtres retrouve uniquement les ingrédients recherchés', () => {
  const correspondances = rechercherIngredients(ingredients, 'fra')
  const filtres = { categories: ['Fruit'], tags: ['Végane'], caloriesMax: 38 }
  const selection = filtrerIngredients(correspondances, filtres)
  assert.deepEqual(selection.map(ingredient => ingredient.nom), ['Fraise'])

  const apresReset = filtrerIngredients(correspondances, creerFiltres())
  assert.deepEqual(apresReset.map(ingredient => ingredient.nom), ['Fraise', 'Framboise'])
})
