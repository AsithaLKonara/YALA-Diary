import { describe, it, expect } from 'vitest';
import { calculateTicketTaxes } from '../pricing';

describe('calculateTicketTaxes', () => {
  it('charges $0 government tax and $0 fixed service tax when guest books own tickets (SELF_ARRANGED)', () => {
    const res = calculateTicketTaxes('SELF_ARRANGED', 0, undefined);
    expect(res).toEqual({
      ticketTotal: 0,
      ticketTax: 0,
      fixedServiceTax: 0,
      governmentTax: 0,
    });
  });

  it('ignores any stray ticket price when SELF_ARRANGED is selected', () => {
    const res = calculateTicketTaxes('SELF_ARRANGED', 100, 'FOREIGN');
    expect(res).toEqual({
      ticketTotal: 0,
      ticketTax: 0,
      fixedServiceTax: 0,
      governmentTax: 0,
    });
  });

  it('charges 18% ticket tax + $10 fixed service tax for COMPANY_PROVIDED foreign tickets', () => {
    const res = calculateTicketTaxes('COMPANY_PROVIDED', 100, 'FOREIGN');
    expect(res).toEqual({
      ticketTotal: 100,
      ticketTax: 18,
      fixedServiceTax: 10,
      governmentTax: 28,
    });
  });

  it('charges 18% ticket tax and $0 fixed service tax for COMPANY_PROVIDED local tickets', () => {
    const res = calculateTicketTaxes('COMPANY_PROVIDED', 50, 'LOCAL');
    expect(res).toEqual({
      ticketTotal: 50,
      ticketTax: 9,
      fixedServiceTax: 0,
      governmentTax: 9,
    });
  });

  it('charges $0 when entranceTicketType is undefined or null', () => {
    expect(calculateTicketTaxes(undefined, undefined, undefined)).toEqual({
      ticketTotal: 0,
      ticketTax: 0,
      fixedServiceTax: 0,
      governmentTax: 0,
    });
    expect(calculateTicketTaxes(null, null, null)).toEqual({
      ticketTotal: 0,
      ticketTax: 0,
      fixedServiceTax: 0,
      governmentTax: 0,
    });
  });
});
