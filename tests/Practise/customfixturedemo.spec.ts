import { customtest, expect } from '../utils/fixture';

customtest('Custom fixture demo', async ({ authenticatedPage }) => {
  await authenticatedPage.goto(
    'https://rahulshettyacademy.com/client'
  );

  await expect(authenticatedPage).toHaveURL(
    /client/
  );
});