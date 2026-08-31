export interface PdfSettings {
  title?: string;
  subtitle?: string;
  logoUrl?: string;
}

export interface Catalog {
  id: string;
  name: string;
  description?: string;
  active: boolean;
  pdfSettings?: PdfSettings;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CatalogInput {
  name: string;
  description?: string;
  pdfSettings?: PdfSettings;
}
