'use strict';

var assert = require('chai').assert;
var almaInPageBillingCountry = require('../../../../cartridges/int_alma/cartridge/static/default/js/almaInPageBillingCountry');

/**
 * A document whose billing country field holds the given value, or has no such field when undefined
 * @param {string|undefined} value the field value
 * @returns {Object} a document double
 */
function documentWithBillingCountry(value) {
    return {
        getElementById: function (id) {
            return id === 'billingCountry' && value !== undefined ? { value: value } : null;
        }
    };
}

describe('almaInPageBillingCountry', function () {
    describe('read', function () {
        it('returns the country of the billing address form', function () {
            assert.equal(almaInPageBillingCountry.read(documentWithBillingCountry('IT')), 'IT');
        });

        it('returns nothing when no country is selected', function () {
            assert.isUndefined(almaInPageBillingCountry.read(documentWithBillingCountry('')));
        });

        it('returns nothing without a billing address form', function () {
            assert.isUndefined(almaInPageBillingCountry.read(documentWithBillingCountry(undefined)));
        });
    });

    describe('withBillingCountry', function () {
        it('adds the billing country to the In-Page options', function () {
            assert.deepEqual(
                almaInPageBillingCountry.withBillingCountry({ merchantId: 'merchant_1' }, 'IT'),
                { merchantId: 'merchant_1', billingCountry: 'IT' }
            );
        });

        it('leaves the In-Page options unchanged without a billing country', function () {
            assert.deepEqual(
                almaInPageBillingCountry.withBillingCountry({ merchantId: 'merchant_1' }, undefined),
                { merchantId: 'merchant_1' }
            );
        });
    });
});
