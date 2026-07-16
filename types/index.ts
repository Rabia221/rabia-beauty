export type ProductVariant={name:string;sku:string;shade?:string;size?:string;price:number;stock:number};
export type ProductDTO={_id?:string;name:string;slug:string;shortDescription:string;description:string;category:string;brand:string;images:string[];price:number;compareAtPrice?:number;stock:number;rating:number;reviewCount:number;featured:boolean;tags:string[];variants:ProductVariant[]};
