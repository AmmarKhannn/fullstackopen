describe('Blog List app', () => {
  const username = Cypress.env('username') || 'testuser'
  const password = Cypress.env('password') || 'password'

  beforeEach(() => {
    cy.visit('/')
  })

  it('shows the login form by default', () => {
    cy.contains('Log in to application').should('be.visible')
    cy.get('#username').should('be.visible')
    cy.get('#password').should('be.visible')
  })

  it('allows a user to log in and log out', () => {
    cy.get('#username').type(username)
    cy.get('#password').type(password)
    cy.contains('button', 'Login').click()
    cy.get('[data-testid="logged-user"]').should('be.visible')
    cy.contains('button', 'Logout').click()
    cy.contains('Log in to application').should('be.visible')
  })
})
