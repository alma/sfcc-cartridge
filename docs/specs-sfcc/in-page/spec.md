# Capability: In-Page Payment — SFCC refinement

## Purpose

Refines the canonical `in-page` capability of `alma/cms-plugin-specs` for the SFCC cartridge on the SFRA storefront. It covers only what the cartridge implemented through the factory: the rest of the canonical spec is not refined here yet.

## Requirements

### Requirement: The billing country is the one of the payment stage's billing address form

> Refines canonical Requirement « The frame shows the conditions of the customer's billing country ».

On SFRA, the customer enters or picks the billing address on the payment stage, the same stage that shows the Alma frame. The form is filled beforehand with the billing address of the basket. The frame MUST be initialized with the country selected in that form, an ISO 3166-1 alpha-2 code. When no country is selected, the frame MUST be initialized without a country.

When the customer changes that country while an Alma frame is open, by editing the form or by picking another saved address, the frame MUST be initialized again with the new country, without a page reload. Selecting another payment method closes the frame: a later change of country MUST NOT open it again.

#### Scenario: Picking a saved address in another country updates the frame

> Refines canonical Scenario « Changing the billing country updates the frame ».

- **GIVEN** In-Page is enabled and the payment stage shows the frame of the 3x plan for a billing address in France
- **WHEN** the customer picks a saved billing address in Italy
- **THEN** the frame shows the 3x plan for Italy without a page reload
- **AND** a single frame is displayed

## References

- Canonical: `specs/in-page/spec.md` in `alma/cms-plugin-specs`.
