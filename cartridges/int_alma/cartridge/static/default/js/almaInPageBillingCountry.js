/* Loaded as a browser script before almaCheckout.js, and required by the unit tests. */
var almaInPageBillingCountry = (function () {
    /**
     * Country of the billing address form of the payment stage, as SFRA renders it
     * @param {Document} doc the checkout page
     * @returns {string|undefined} its ISO 3166-1 alpha-2 code, undefined when none is selected
     */
    function read(doc) {
        var field = doc.getElementById('billingCountry');

        return field && field.value ? field.value : undefined;
    }

    /**
     * In-Page options with the billing country, so Alma shows the conditions of that country
     * @param {Object} options the In-Page options
     * @param {string|undefined} billingCountry the billing country
     * @returns {Object} the options, unchanged without a billing country
     */
    function withBillingCountry(options, billingCountry) {
        return billingCountry ? Object.assign({}, options, { billingCountry: billingCountry }) : options;
    }

    return {
        read: read,
        withBillingCountry: withBillingCountry
    };
}());

if (typeof module !== 'undefined') {
    module.exports = almaInPageBillingCountry;
}
