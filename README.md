# North Star Bakery — Touchstone 4

Extends the original Touchstone 3 four-page website and responsive styles. The new Products page favorites list saves product IDs using localStorage, and the existing Contact and Preorders form provides field-level JavaScript validation.

## Preview and repository
1. Extract this ZIP. Upload the contents (including the assets folder) to the same public GitHub repository used for Touchstone 3.
2. Open the repository in Codespaces. In the terminal, run `python3 -m http.server 8000`.
3. In the Ports tab, make port 8000 public if your course requires an unauthenticated preview. Open the forwarded URL and copy it into the assignment. Verify the link in a signed-out or private browser window.
4. Paste the public repository URL in the assignment too.

## Test
- Products: save Breads and Pastries. The count and list update. Reload; both favorites should return. Remove one and reload again.
- Contact and Preorders: try a blank name, invalid email, no request type, and short details. Field-level errors should appear; supply valid details and resubmit. Valid input shows an honest demonstration confirmation.
- Check navigation and images on all pages at desktop and mobile sizes.
- The prototype has no backend, does not transmit requests, and stores only favorite product IDs. Pricing and business details are sample course content.
