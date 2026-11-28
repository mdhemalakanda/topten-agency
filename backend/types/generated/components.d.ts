import type { Schema, Struct } from '@strapi/strapi';

export interface SharedTextEntry extends Struct.ComponentSchema {
  collectionName: 'components_text_entries';
  info: {
    description: 'One editable text string (key \u2192 Bangla + English)';
    displayName: 'Text Entry';
    icon: 'pencil';
  };
  attributes: {
    key: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 120;
      }>;
    textBn: Schema.Attribute.Text;
    textEn: Schema.Attribute.Text;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.text-entry': SharedTextEntry;
    }
  }
}
