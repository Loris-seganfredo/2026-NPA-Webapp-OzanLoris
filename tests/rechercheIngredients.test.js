import assert from 'node:assert/strict'
import { test } from 'node:test'
import { rechercherIngredients } from '../src/utils/rechercheIngredients.js'

const ingredients = [
  { nom: 'Maïs' },
  { nom: 'Fraise' },
  { nom: 'Oignon rouge' },
  { nom: 'Framboise' },
]

test('Une recherche vide ou composée d’espaces affiche toute la liste', () => {
  assert.deepEqual(rechercherIngredients(ingredients, ''), ingredients)
  assert.deepEqual(rechercherIngredients(ingredients, ' '.repeat(3)), ingredients)
})

test('La recherche ignore les accents, les majuscules et les espaces autour du texte', () => {
  assert.deepEqual(rechercherIngredients(ingredients, '  MAIS  '), [{ nom: 'Maïs' }])
  assert.deepEqual(rechercherIngredients(ingredients, 'maïs'), [{ nom: 'Maïs' }])
})

test('Une partie du nom suffit et les résultats gardent leur ordre', () => {
  assert.deepEqual(rechercherIngredients(ingredients, 'fra'), [{ nom: 'Fraise' }, { nom: 'Framboise' }])
  assert.deepEqual(rechercherIngredients(ingredients, 'rouge'), [{ nom: 'Oignon rouge' }])
})

test('Un nom absent ne renvoie aucun ingrédient', () => {
  assert.deepEqual(rechercherIngredients(ingredients, 'chocolat'), [])
})
