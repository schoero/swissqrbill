import PDFDocument from "pdfkit";
import { describe, expect, it, vi } from "vitest";

import { Table } from "swissqrbill:pdf";
import {
  alignmentOverrides,
  alignmentVariants,
  autoWidth,
  backgroundColorOverrides,
  borderColor,
  borderOverrides,
  borderThickness,
  fontSizeOverrides,
  header,
  headerAfterPageBreak,
  headerRowAtPageBottom,
  headerRowBeforeTallRow,
  multipleHeaderRows,
  overflowingSecondHeaderRow,
  oversizedRowWithHeader,
  paddingOverrides,
  paddingVariants,
  repeatedHeaderRows,
  reusedHeaderRow,
  singleCell,
  textColorOverrides,
  tupleShorthand
} from "swissqrbill:tests:data/table.js";
import { getPageGeometries, TestDocument, trackTextsByPage } from "swissqrbill:tests:utils/pdf.js";


describe("table", async () => {

  it("should convert the values of tuples shorthand syntax correctly", async () => {
    const pdf = new TestDocument("table/tuple-shorthand.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(tupleShorthand);

    table.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override background colors correctly", async () => {
    const pdf = new TestDocument("table/background-color.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(backgroundColorOverrides);

    table.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override text colors correctly", async () => {
    const pdf = new TestDocument("table/text-color.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(textColorOverrides);

    table.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override text alignment correctly", async () => {
    const pdf = new TestDocument("table/alignment.pdf", { layout: "landscape", size: "A4" });
    const variantsTable = new Table(alignmentVariants);
    const overridesTable = new Table(alignmentOverrides);

    variantsTable.attachTo(pdf);
    pdf.moveDown();
    overridesTable.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override borders correctly", async () => {
    const pdf = new TestDocument("table/border.pdf", { layout: "landscape", size: "A4" });
    const borderThicknessTable = new Table(borderThickness);
    const borderOverridesTable = new Table(borderOverrides);
    const borderColorTable = new Table(borderColor);

    borderThicknessTable.attachTo(pdf);
    pdf.moveDown();
    borderOverridesTable.attachTo(pdf);
    pdf.moveDown();
    borderColorTable.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override paddings correctly", async () => {
    const pdf = new TestDocument("table/padding.pdf", { layout: "landscape", size: "A4" });
    const paddingTable = new Table(paddingVariants);
    const paddingOverridesTable = new Table(paddingOverrides);

    paddingTable.attachTo(pdf);
    pdf.moveDown();
    paddingOverridesTable.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render and override font sizes correctly", async () => {
    const pdf = new TestDocument("table/font-size.pdf", { layout: "landscape", size: "A4" });
    const fontSizeOverridesTable = new Table(fontSizeOverrides);

    fontSizeOverridesTable.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should always fill the entire width if possible, but should not enforce it", async () => {
    const pdf = new TestDocument("table/width.pdf", { layout: "landscape", size: "A4" });
    const autoWidthTable = new Table(autoWidth);

    autoWidthTable.attachTo(pdf);
    pdf.moveDown();

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render the header row on every page", async () => {
    const pdf = new TestDocument("table/header.pdf", { layout: "landscape", size: "A4" });
    const headerTable = new Table(header);

    headerTable.attachTo(pdf);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should not repeat a header row on the pages before it", async () => {
    const pdf = new TestDocument("table/multiple-header-rows.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(multipleHeaderRows);

    expect(() => table.attachTo(pdf)).not.toThrow();
    expect(pdf.bufferedPageRange()).toEqual({ count: 2, start: 0 });

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should repeat every header row that comes before a new page", async () => {
    const pdf = new TestDocument("table/repeated-header-rows.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(repeatedHeaderRows);
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "column header", "row 1", "row 2", "row 3", "row 4"],
      ["first header", "column header", "row 5", "section header", "row 6", "row 7"],
      ["first header", "column header", "section header", "row 8", "row 9", "row 10"]
    ]);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should repeat a header row with multiple columns on a single new page", async () => {
    const pdf = new TestDocument("table/multi-column-header-row.pdf", { layout: "landscape", size: "A4" });
    const table = new Table({
      borderWidth: 1,
      rows: [
        { columns: [{ text: "position" }, { text: "amount" }], header: true, height: 20 },
        ...Array.from({ length: 6 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["position", "amount", "row 1", "row 2", "row 3", "row 4"],
      ["position", "amount", "row 5", "row 6"]
    ]);

    await pdf.writeFile();
  });

  it("should render a header row object at every position it is used", async () => {
    const pdf = new TestDocument("table/reused-header-row.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(reusedHeaderRow);
    const getTextsByPage = trackTextsByPage(pdf);

    expect(() => table.attachTo(pdf)).not.toThrow();
    expect(getTextsByPage()).toEqual([
      ["first header", "row 1", "row 2", "row 3", "row 4"],
      ["first header", "row 5", "row 6", "first header", "row 7", "row 8"]
    ]);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should repeat the header row if it is not the first row", async () => {
    const pdf = new TestDocument("table/header-after-page-break.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(headerAfterPageBreak);
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["before 1", "before 2", "before 3", "before 4"],
      ["before 5", "before 6", "header", "after 1", "after 2"],
      ["header", "after 3", "after 4", "after 5", "after 6"]
    ]);

    await pdf.writeFile();
  });

  it("should move a header row to the next page together with the row after it", async () => {
    const pdf = new TestDocument("table/header-row-at-page-bottom.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(headerRowAtPageBottom);
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "row 1", "row 2", "row 3", "row 4"],
      ["first header", "second header", "row 5", "row 6"]
    ]);

    await pdf.writeFile();
  });

  it("should not move a header row to a new page if the row after it doesn't fit below it there either", async () => {
    const pdf = new TestDocument("table/header-row-before-tall-row.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(headerRowBeforeTallRow);
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "row 1", "row 2", "row 3", "second header"],
      ["first header", "second header", "tall row"],
      ["first header", "second header", "row 4"]
    ]);

    await pdf.writeFile();
  });

  it("should move a header row to the next page if the row after it ends exactly at the bottom of the page", async () => {
    const pdf = new TestDocument("table/header-row-before-row-at-page-bottom.pdf", { layout: "landscape", size: "A4" });

    // With these heights, the bottom of "row 5" rounds differently depending on the order the heights are added in
    const table = new Table({
      borderWidth: 1,
      rows: [
        { columns: [{ text: "first header" }], header: true, height: 35.92 },
        ...[95.53, 81.1, 115.71, 29.34].map((height, index) => ({ columns: [{ text: `row ${index + 1}` }], height })),
        { columns: [{ text: "second header" }], header: true, height: 23.99 },
        { columns: [{ text: "row 5" }], height: 69.69 }
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "row 1", "row 2", "row 3", "row 4"],
      ["first header", "second header", "row 5"]
    ]);

    await pdf.writeFile();
  });

  it("should repeat the first header row above a later header row that overflows", async () => {
    const pdf = new TestDocument("table/overflowing-second-header-row.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(overflowingSecondHeaderRow);
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "row 1", "row 2", "row 3", "row 4"],
      ["first header", "second header", "row 5", "row 6"]
    ]);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should render overflowing rows on new pages if the table is attached to a page that has pages after it", async () => {
    const pdf = new TestDocument("table/attach-to-earlier-page.pdf", { layout: "landscape", size: "A4" });
    pdf.addPage({ layout: "landscape", size: "A4" });
    pdf.addPage({ layout: "landscape", size: "A4" });
    pdf.switchToPage(0);

    const table = new Table({
      rows: [
        { columns: [{ text: "header" }], header: true, height: 20 },
        ...Array.from({ length: 3 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 250 }))
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf, 72, 72);

    expect(getTextsByPage()).toEqual([
      ["header", "row 1"],
      [],
      [],
      ["header", "row 2"],
      ["header", "row 3"]
    ]);

    await pdf.writeFile();
  });

  it("should add new pages with the size and layout of the page the table starts on and the document's margins", async () => {
    const pdf = new TestDocument("table/start-page-size.pdf", { autoFirstPage: false, margin: 20 });
    pdf.addPage({ layout: "landscape", margin: 40, size: "A5" });

    const table = new Table({
      rows: Array.from({ length: 7 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["row 1", "row 2", "row 3"],
      ["row 4", "row 5", "row 6"],
      ["row 7"]
    ]);

    const a5Landscape = { height: 419.53, layout: "landscape", size: "A5", width: 595.28 };

    expect(getPageGeometries(pdf)).toEqual([
      { ...a5Landscape, margins: { bottom: 40, left: 40, right: 40, top: 40 } },
      { ...a5Landscape, margins: { bottom: 20, left: 20, right: 20, top: 20 } },
      { ...a5Landscape, margins: { bottom: 20, left: 20, right: 20, top: 20 } }
    ]);

    await pdf.writeFile();
  });

  it("should apply the margin changes of a pageAdded listener only once to every new page", async () => {
    const pdf = new TestDocument("table/start-page-margins.pdf", { autoFirstPage: false });
    pdf.on("pageAdded", () => {
      pdf.page.margins.bottom += 100;
    });
    pdf.addPage({ margin: 40, size: "A4" });

    const table = new Table({
      rows: Array.from({ length: 16 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["row 1", "row 2", "row 3", "row 4", "row 5", "row 6"],
      ["row 7", "row 8", "row 9", "row 10", "row 11"],
      ["row 12", "row 13", "row 14", "row 15", "row 16"]
    ]);

    expect(getPageGeometries(pdf).map(({ margins }) => margins.bottom)).toEqual([140, 172, 172]);

    await pdf.writeFile();
  });

  it("should add new pages with the document's options at the time they are added", async () => {
    const pdf = new TestDocument("table/changed-document-options.pdf");
    pdf.on("pageAdded", () => {
      pdf.options.margin = 20;
    });

    const table = new Table({
      rows: Array.from({ length: 16 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["row 1", "row 2", "row 3", "row 4", "row 5", "row 6"],
      ["row 7", "row 8", "row 9", "row 10", "row 11", "row 12"],
      ["row 13", "row 14", "row 15", "row 16"]
    ]);

    expect(getPageGeometries(pdf).map(({ margins }) => margins.top)).toEqual([72, 72, 20]);

    await pdf.writeFile();
  });

  it("should start the rows on new pages at the top margin if a pageAdded listener moves doc.y above it", async () => {
    const pdf = new TestDocument("table/page-added-header-in-margin.pdf", { layout: "landscape", size: "A4" });
    pdf.on("pageAdded", () => {
      pdf.text("page header", 72, 30);
    });

    // Three of these rows fit below the top margin, but four below the page header
    const table = new Table({
      borderWidth: 1,
      rows: Array.from({ length: 10 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 115 }))
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["row 1", "row 2", "row 3"],
      ["page header", "row 4", "row 5", "row 6"],
      ["page header", "row 7", "row 8", "row 9"],
      ["page header", "row 10"]
    ]);
    expect(pdf.y).toBe(72 + 115);

    await pdf.writeFile();
  });

  it("should not keep adding pages if a pageAdded listener moves doc.y below the bottom margin", async () => {
    const pdf = new TestDocument("table/page-added-footer.pdf", { layout: "landscape", size: "A4" });
    pdf.on("pageAdded", () => {
      pdf.text("page footer", 72, pdf.page.height - 40, { lineBreak: false });
    });

    const table = new Table({
      borderWidth: 1,
      rows: [
        { columns: [{ text: "header" }], header: true, height: 20 },
        ...Array.from({ length: 10 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    const addPage = pdf.addPage.bind(pdf);
    const addPageSpy = vi.spyOn(pdf, "addPage").mockImplementation(options => {
      if(addPageSpy.mock.calls.length > 10){
        throw new Error("Table keeps adding pages");
      }
      return addPage(options);
    });

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["header", "row 1", "row 2", "row 3", "row 4"],
      ["page footer", "header", "row 5", "row 6", "row 7", "row 8"],
      ["page footer", "header", "row 9", "row 10"]
    ]);

    await pdf.writeFile();
  });

  it("should keep the cells of a row on one page if it doesn't fit on a new page with a larger top margin either", async () => {
    const pdf = new TestDocument("table/tall-row-larger-top-margin.pdf", { autoFirstPage: false, layout: "landscape" });
    pdf.addPage({ layout: "landscape", margin: 0, size: "A4" });

    const table = new Table({
      borderWidth: 1,
      rows: [
        { columns: [{ text: "row 1 cell 1" }, { text: "row 1 cell 2" }], height: 100 },
        { columns: [{ text: "row 2 cell 1" }, { text: "row 2 cell 2" }], height: 500 }
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["row 1 cell 1", "row 1 cell 2"],
      ["row 2 cell 1", "row 2 cell 2"]
    ]);

    await pdf.writeFile();
  });

  it("should add a page with the document's options and A4 as the fallback size if the document has no page", () => {
    const pdf = new PDFDocument({ autoFirstPage: false, layout: "landscape", margin: 40 });

    const table = new Table({
      rows: Array.from({ length: 7 }, (_, index) => ({ columns: [{ text: `row ${index + 1}` }], height: 100 }))
    });
    const getTextsByPage = trackTextsByPage(pdf);

    table.attachTo(pdf, 40, 40);

    expect(getTextsByPage()).toEqual([
      ["row 1", "row 2", "row 3", "row 4", "row 5"],
      ["row 6", "row 7"]
    ]);

    expect(getPageGeometries(pdf)).toEqual(Array.from({ length: 2 }, () => ({
      height: 595.28,
      layout: "landscape",
      margins: { bottom: 40, left: 40, right: 40, top: 40 },
      size: "A4",
      width: 841.89
    })));
  });

  it("should render the table if earlier pages of the document have already been flushed", async () => {
    const pdf = new PDFDocument({ layout: "landscape", size: "A4" });
    pdf.addPage({ layout: "landscape", size: "A4" });
    pdf.addPage({ layout: "landscape", size: "A4" });

    const table = new Table({
      rows: Array.from({ length: 3 }, () => ({ columns: [{ text: "row" }], height: 250 }))
    });

    expect(pdf.bufferedPageRange()).toEqual({ count: 1, start: 2 });
    expect(() => table.attachTo(pdf)).not.toThrow();
    expect(pdf.bufferedPageRange()).toEqual({ count: 3, start: 2 });
  });

  it("should render the same output when the same table is attached multiple times", async () => {
    const firstPdf = new TestDocument("table/attach-first.pdf", { layout: "landscape", size: "A4" });
    const secondPdf = new TestDocument("table/attach-second.pdf", { layout: "landscape", size: "A4" });
    const headerTable = new Table(header);

    headerTable.attachTo(firstPdf);
    headerTable.attachTo(secondPdf);

    await firstPdf.writeFile();
    await secondPdf.writeFile();

    expect(firstPdf.snapshots.length).toBeGreaterThan(1);
    expect(secondPdf.snapshots).toEqual(firstPdf.snapshots);
  });

  it("should not keep adding pages for a row that is taller than the page", async () => {
    const pdf = new TestDocument("table/oversized-row.pdf", { layout: "landscape", size: "A4" });
    const table = new Table(oversizedRowWithHeader);

    const addPage = pdf.addPage.bind(pdf);
    const addPageSpy = vi.spyOn(pdf, "addPage").mockImplementation(options => {
      if(addPageSpy.mock.calls.length > 10){
        throw new Error("Table keeps adding pages");
      }
      return addPage(options);
    });

    table.attachTo(pdf);

    expect(pdf.bufferedPageRange()).toEqual({ count: 3, start: 0 });

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

  it("should not keep adding pages for a row that is taller than the page below multiple header rows", async () => {
    const pdf = new TestDocument("table/oversized-row-below-multiple-header-rows.pdf", { layout: "landscape", size: "A4" });

    // These heights add up differently depending on the order, which used to make the oversized row overflow again
    const table = new Table({
      borderWidth: 1,
      rows: [
        { columns: [{ text: "first header" }], header: true, height: 20.2 },
        { columns: [{ text: "second header" }], header: true, height: 20.1 },
        { columns: [{ text: "row" }], height: 300 },
        { columns: [{ text: "oversized row" }], height: 500 }
      ]
    });
    const getTextsByPage = trackTextsByPage(pdf);

    const addPage = pdf.addPage.bind(pdf);
    const addPageSpy = vi.spyOn(pdf, "addPage").mockImplementation(options => {
      if(addPageSpy.mock.calls.length > 10){
        throw new Error("Table keeps adding pages");
      }
      return addPage(options);
    });

    table.attachTo(pdf);

    expect(getTextsByPage()).toEqual([
      ["first header", "second header", "row"],
      ["first header", "second header", "oversized row"]
    ]);

    await pdf.writeFile();
  });

  it("should render the table on the specified position", async () => {
    const pdf = new TestDocument("table/position.pdf", { layout: "landscape", margin: 0, size: "A4" });
    const headerTable = new Table(singleCell);

    headerTable.attachTo(pdf, pdf.page.width / 2 - 50, pdf.page.height / 2 - 50);

    await pdf.writeFile();

    expect(pdf.snapshots).toMatchSnapshot();
  });

});
