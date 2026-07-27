const cds = require('@sap/cds')
const { GET, POST, expect } = cds.test(__dirname + '/../..')

describe('EweUiService - Units', () => {
  test('GET Units liefert Testdaten', async () => {
    const { status, data } = await GET('/odata/v4/ewe-ui/Units')
    expect(status).to.equal(200)
    expect(data.value.length).to.be.greaterThan(0)
  })

  test('POST Units ohne unitCode liefert Status 400', async () => {
    const err = await POST('/odata/v4/ewe-ui/Units', {
      text: 'Kilogramm',
      iSOCode: 'KGM'
    }).catch(e => e)

    expect(err.response.status).to.equal(400)
    expect(err.response.data.error.code).to.equal('400')
  })

  test('POST Units ohne unitCode liefert korrekte Error-Message', async () => {
    const err = await POST('/odata/v4/ewe-ui/Units', {
      text: 'Kilogramm',
      iSOCode: 'KGM'
    }).catch(e => e)

    expect(err.response.status).to.equal(400)
    expect(err.response.data.error.message).to.equal('ERROR_UNITCODE_IS_REQUIRED')
  })
})