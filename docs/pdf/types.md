  
# Types
  
- Type aliases
  
  - [Language](#type-alias-language)
  - [FontName](#type-alias-fontname)
  - [Currency](#type-alias-currency)
  - [Data](#interface-data)
  - [Debtor](#interface-debtor)
  - [Creditor](#interface-creditor)
  - [PDFOptions](#interface-pdfoptions)
  - [SVGOptions](#interface-svgoptions)
  
<br/>
  
## Type aliases
  
### Type alias: Language
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L174C0)  
  
#### Type
  
`"DE"` | `"EN"` | `"FR"` | `"IT"` | `"RM"`  
  
<br/>
  
### Type alias: FontName
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L175C0)  
  
#### Type
  
`"Arial"` | `"Frutiger"` | `"Helvetica"` | `"Liberation Sans"`  
  
<br/>
  
### Type alias: Currency
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L176C0)  
  
#### Type
  
`"CHF"` | `"EUR"`  
  
<br/>
  
### Interface: Data
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L1C0)  
  
- **creditor** [`Creditor`](#interface-creditor) Creditor related data.
- **currency** `"CHF"` | `"EUR"` The currency to be used. **3 characters.**.
  
  EUR should only be used with a conventional IBAN. QR-IBANs and QR-References are limited to CHF as of version 2.4 of the specifications.
- **additionalInformation** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Additional information. **Max 140 characters.**.
  
  Bill information contain coded information for automated booking of the payment. The data is not forwarded with the payment. `optional`
- **amount** [`number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) The amount. **Max. 12 digits.**. `optional`
- **av1** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Alternative scheme. **Max. 100 characters.**.
  
  Parameter character chain of the alternative scheme according to the syntax definition in the [“Alternative procedures” section](https://www.six-group.com/dam/download/banking-services/standardization/qr-bill/ig-qr-bill-v2.4-en.pdf#page=23). `optional`
- **av2** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Alternative scheme. **Max. 100 characters.**.
  
  Parameter character chain of the alternative scheme according to the syntax definition in the [“Alternative procedures” section](https://www.six-group.com/dam/download/banking-services/standardization/qr-bill/ig-qr-bill-v2.4-en.pdf#page=23). `optional`
- **debtor** [`Debtor`](#interface-debtor) Debtor related data.
  
  For payments in EUR, the address of the debtor may not be forwarded to the creditor. `optional`
- **message** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) A message. **Max. 140 characters.**.
  
  Message can be used to indicate the payment purpose or for additional textual information about payments with a structured reference.
  For payments in EUR, a message used together with a structured reference may not be forwarded to the creditor. `optional`
- **reference** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) A reference number. **Max 27 characters.**.
  
  QR-IBAN: Maximum 27 characters. Must be filled if a QR-IBAN is used. Should only be used with CHF.
  Creditor Reference (ISO 11649): Maximum 25 characters. `optional`
  
<br/>
  
### Interface: Debtor
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L65C0)  
  
- **address** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Address. **Max 70 characters.**.
- **city** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) City. **Max 35 characters.**.
- **country** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Country code. **2 characters.**.
- **name** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Name. **Max. 70 characters.**.
- **zip** [`number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) | [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Postal code. **Max 16 characters.**.
- **buildingNumber** [`number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) | [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Building number. **Max 16 characters.**. `optional`
  
<br/>
  
### Interface: Creditor
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L98C0)  
  
- **address** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Address. **Max 70 characters.**.
- **city** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) City. **Max 35 characters.**.
- **country** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Country code. **2 characters.**.
- **name** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Name. **Max. 70 characters.**.
- **zip** [`number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) | [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Postal code. **Max 16 characters.**.
- **buildingNumber** [`number`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number) | [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) Building number. **Max 16 characters.**. `optional`
- **account** [`string`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String) The IBAN. **21 characters.**.
  
<br/>
  
### Interface: PDFOptions
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L158C0)  
  
- **fontName** `"Arial"` | `"Frutiger"` | `"Helvetica"` | `"Liberation Sans"` Font used for the QR-Bill.
  For PDFs, fonts other than Helvetica must be registered in the PDFKit document, together with a bold variant named `<fontName>-Bold` [http://pdfkit.org/docs/text.html#fonts](http://pdfkit.org/docs/text.html#fonts) . `optional`
  
  *Example:*
  
  ```ts
  // Register the font
  pdf.registerFont("Liberation Sans", "path/to/LiberationSans-Regular.ttf");
  pdf.registerFont("Liberation Sans-Bold", "path/to/LiberationSans-Bold.ttf");
  const qrBill = new SwissQRBill(data, { fontName: "Liberation Sans" });
  ```
  
- **language** `"DE"` | `"EN"` | `"FR"` | `"IT"` | `"RM"` The language with which the bill is rendered. `optional`
- **outlines** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to render the outlines. This option may be disabled if you use perforated paper. `optional`
- **renderAdditionalInformation** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to render `additionalInformation` visibly in the payment part text.
  Must be set to `true` if the field contains personal data within the meaning of the applicable data protection legislation.
  
  The value is still encoded in the QR payload even when this is `false` `optional`
- **scissors** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to show the scissors icons. For PDFs, the text `Separate before paying in` is shown instead when this is set to `false` `optional`
- **separate** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to show the text `Separate before paying in` `optional`
  
<br/>
  
### Interface: SVGOptions
  
Defined in: [src/shared/types.ts](../../src/shared/types.ts#L170C0)  
  
- **fontName** `"Arial"` | `"Frutiger"` | `"Helvetica"` | `"Liberation Sans"` Font used for the QR-Bill.
  For PDFs, fonts other than Helvetica must be registered in the PDFKit document, together with a bold variant named `<fontName>-Bold` [http://pdfkit.org/docs/text.html#fonts](http://pdfkit.org/docs/text.html#fonts) . `optional`
  
  *Example:*
  
  ```ts
  // Register the font
  pdf.registerFont("Liberation Sans", "path/to/LiberationSans-Regular.ttf");
  pdf.registerFont("Liberation Sans-Bold", "path/to/LiberationSans-Bold.ttf");
  const qrBill = new SwissQRBill(data, { fontName: "Liberation Sans" });
  ```
  
- **language** `"DE"` | `"EN"` | `"FR"` | `"IT"` | `"RM"` The language with which the bill is rendered. `optional`
- **outlines** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to render the outlines. This option may be disabled if you use perforated paper. `optional`
- **renderAdditionalInformation** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to render `additionalInformation` visibly in the payment part text.
  Must be set to `true` if the field contains personal data within the meaning of the applicable data protection legislation.
  
  The value is still encoded in the QR payload even when this is `false` `optional`
- **scissors** [`boolean`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Boolean) Whether you want to show the scissors icons. For PDFs, the text `Separate before paying in` is shown instead when this is set to `false` `optional`
