describe('User Registration Flow', () => {
  beforeEach(() => {
    cy.intercept('POST', '**/api/v1/auth/send-otp', {
      statusCode: 200,
      body: {
        message: 'OTP sent successfully',
      },
    }).as('sendOTP');

    cy.intercept('POST', '**/api/v1/auth/register', {
      statusCode: 201,
      body: {
        message: 'Registration successful',
        data: {
          user: {
            _id: '1',
            email: 'newuser@example.com',
            role: 'citizen',
          },
          tokens: {
            accessToken: 'mock-token',
            refreshToken: 'mock-refresh',
            expiresIn: 3600,
          },
        },
      },
    }).as('register');
  });

  it('should complete user registration with OTP', () => {
    cy.visit('/register');

    // Fill registration form
    cy.get('input[name="citizenId"]').type('CIT-001');
    cy.get('input[name="aadhaarNumber"]').type('123456789012');
    cy.get('input[name="email"]').type('newuser@example.com');
    cy.get('input[name="profile.firstName"]').type('John');
    cy.get('input[name="profile.lastName"]').type('Doe');
    cy.get('input[name="profile.phone"]').type('1234567890');
    cy.get('input[name="profile.dateOfBirth"]').type('1990-01-01');
    cy.get('select[name="profile.gender"]').select('male');
    cy.get('input[name="profile.address.street"]').type('123 Main St');
    cy.get('input[name="profile.address.city"]').type('City');
    cy.get('input[name="profile.address.state"]').type('State');
    cy.get('input[name="profile.address.pincode"]').type('123456');
    cy.get('input[name="password"]').type('password123');
    cy.get('input[name="confirmPassword"]').type('password123');

    // Send OTP
    cy.get('button').contains(/send.*otp/i).click();
    cy.wait('@sendOTP');

    // Enter OTP
    cy.get('input[aria-label*="digit"]').each(($input, index) => {
      cy.wrap($input).type(String(index + 1));
    });

    // Submit registration
    cy.get('button').contains(/verify.*register|submit/i).click();
    cy.wait('@register');

    // Verify redirect to dashboard
    cy.url().should('include', '/dashboard');
    cy.contains(/welcome|dashboard/i).should('be.visible');
  });
});

