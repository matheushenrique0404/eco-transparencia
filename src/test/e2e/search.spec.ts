import { test, expect } from '@playwright/test'

test.describe('Search Flow', () => {
  test('should search for a company and display results', async ({ page }) => {
    // Navigate to home page
    await page.goto('/')
    
    // Check if the page loads correctly
    await expect(page.getByText('Eco Transparência')).toBeVisible()
    await expect(page.getByText('Consulte o Score Socioambiental')).toBeVisible()
    
    // Navigate to search page
    await page.click('text=Busca Avançada')
    await expect(page).toHaveURL('/busca')
    
    // Fill search form
    await page.fill('input[name="nome"]', 'Empresa Demo')
    
    // Submit search
    await page.click('button[type="submit"]')
    
    // Should redirect to results or entity page
    await expect(page).toHaveURL(/\/resultados|\/entidade/)
    
    // Check if results are displayed
    await expect(page.getByText('Empresa Demo')).toBeVisible()
  })

  test('should validate CPF input', async ({ page }) => {
    await page.goto('/busca')
    
    // Fill invalid CPF
    await page.fill('input[name="cpf"]', '123')
    
    // Submit form
    await page.click('button[type="submit"]')
    
    // Should show validation error
    await expect(page.getByText('CPF inválido')).toBeVisible()
  })

  test('should validate CNPJ input', async ({ page }) => {
    await page.goto('/busca')
    
    // Fill invalid CNPJ
    await page.fill('input[name="cnpj"]', '123')
    
    // Submit form
    await page.click('button[type="submit"]')
    
    // Should show validation error
    await expect(page.getByText('CNPJ inválido')).toBeVisible()
  })

  test('should require at least one field', async ({ page }) => {
    await page.goto('/busca')
    
    // Submit empty form
    await page.click('button[type="submit"]')
    
    // Should show validation error
    await expect(page.getByText('Preencha pelo menos um campo para buscar')).toBeVisible()
  })
})
