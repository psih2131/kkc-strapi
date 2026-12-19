import type { Schema, Struct } from '@strapi/strapi';

export interface ItemsAboutStatItem extends Struct.ComponentSchema {
  collectionName: 'components_items_about_stat_items';
  info: {
    displayName: 'about_stat_item';
  };
  attributes: {
    description: Schema.Attribute.String;
    is_accent: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    value_text: Schema.Attribute.String;
  };
}

export interface ItemsAboutTextItem extends Struct.ComponentSchema {
  collectionName: 'components_items_about_text_items';
  info: {
    displayName: 'about_text_item';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface ItemsCerteficatItem extends Struct.ComponentSchema {
  collectionName: 'components_items_certeficat_items';
  info: {
    displayName: 'certeficat_item';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ItemsContactItemSec extends Struct.ComponentSchema {
  collectionName: 'components_items_contact_item_secs';
  info: {
    displayName: 'contact_item_sec';
  };
  attributes: {
    description: Schema.Attribute.String;
    link: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface ItemsContactsWidgetItem extends Struct.ComponentSchema {
  collectionName: 'components_items_contacts_widget_items';
  info: {
    displayName: 'contacts-widget-item';
  };
  attributes: {
    link: Schema.Attribute.String;
    svg_icon_code: Schema.Attribute.Text;
    title_item: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface ItemsCycleSlide extends Struct.ComponentSchema {
  collectionName: 'components_items_cycle_slides';
  info: {
    displayName: 'cycle_slide';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    svg_icon: Schema.Attribute.Text;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ItemsFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_items_faq_items';
  info: {
    displayName: 'faq_item';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.String;
  };
}

export interface ItemsFooterContactItem extends Struct.ComponentSchema {
  collectionName: 'components_items_footer_contact_items';
  info: {
    displayName: 'footer_contact_item';
  };
  attributes: {
    link: Schema.Attribute.String;
    svg_icom: Schema.Attribute.Text;
    value: Schema.Attribute.String;
  };
}

export interface ItemsListItem extends Struct.ComponentSchema {
  collectionName: 'components_items_list_items';
  info: {
    displayName: 'list_item';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface ItemsSliderPhotoItem extends Struct.ComponentSchema {
  collectionName: 'components_items_slider_photo_items';
  info: {
    displayName: 'slider_photo_item';
  };
  attributes: {
    img: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ItemsStatItem extends Struct.ComponentSchema {
  collectionName: 'components_items_stat_items';
  info: {
    displayName: 'stat_item';
  };
  attributes: {
    description: Schema.Attribute.String;
    value_text: Schema.Attribute.String;
  };
}

export interface ItemsStructureItem extends Struct.ComponentSchema {
  collectionName: 'components_items_structure_items';
  info: {
    displayName: 'structure_item';
  };
  attributes: {
    anchor: Schema.Attribute.String;
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    facts: Schema.Attribute.Component<'items.stat-item', true>;
    photos: Schema.Attribute.Media<'images', true>;
    text: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface ItemsTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_items_text_blocks';
  info: {
    displayName: 'text_block';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface ItemsTimeWorkItem extends Struct.ComponentSchema {
  collectionName: 'components_items_time_work_items';
  info: {
    displayName: 'time_work_item';
  };
  attributes: {
    name: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedAboutHeroSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_hero_secs';
  info: {
    displayName: 'about_hero_sec';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedAboutStatsSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_stats_secs';
  info: {
    displayName: 'about_stats_sec';
  };
  attributes: {
    stats: Schema.Attribute.Component<'items.about-stat-item', true>;
  };
}

export interface SharedAboutStorySec extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_story_secs';
  info: {
    displayName: 'about_story_sec';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    text: Schema.Attribute.RichText;
    title: Schema.Attribute.String;
  };
}

export interface SharedContacts extends Struct.ComponentSchema {
  collectionName: 'components_shared_contacts';
  info: {
    displayName: 'contacts';
  };
  attributes: {
    emails: Schema.Attribute.Component<'items.contact-item-sec', true>;
    main_phones: Schema.Attribute.Component<'items.contact-item-sec', true>;
    sale_phones: Schema.Attribute.Component<'items.contact-item-sec', true>;
    time_work: Schema.Attribute.Component<'items.time-work-item', true>;
  };
}

export interface SharedContactsSecComponentList extends Struct.ComponentSchema {
  collectionName: 'components_shared_contacts_sec_component_lists';
  info: {
    displayName: 'contacts_sec_component_list';
  };
  attributes: {
    address: Schema.Attribute.String;
    emails: Schema.Attribute.Component<'items.contact-item-sec', true>;
    phones: Schema.Attribute.Component<'items.contact-item-sec', true>;
    time_work: Schema.Attribute.Component<'items.time-work-item', true>;
  };
}

export interface SharedFaqSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_secs';
  info: {
    displayName: 'faq_sec';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    faq_list: Schema.Attribute.Component<'items.faq-item', true>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedHeroAboutSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_hero_about_secs';
  info: {
    displayName: 'hero_about_sec';
  };
  attributes: {
    img_1: Schema.Attribute.Media<'images'>;
    img_2: Schema.Attribute.Media<'images'>;
    list: Schema.Attribute.Component<'items.list-item', true>;
    stat_item_1: Schema.Attribute.Component<'items.stat-item', false>;
    stat_item_2: Schema.Attribute.Component<'items.stat-item', false>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedHomeCycleSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_cycle_secs';
  info: {
    displayName: 'home_cycle_sec';
  };
  attributes: {
    cycle_slider: Schema.Attribute.Component<'items.cycle-slide', true>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedHomeHeroSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_hero_secs';
  info: {
    displayName: 'home_hero_sec';
  };
  attributes: {
    background_image: Schema.Attribute.Media<'images'>;
    button_text: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    subtitle_2: Schema.Attribute.String;
    title: Schema.Attribute.Text;
    title_2: Schema.Attribute.String;
  };
}

export interface SharedHomeNewsSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_news_secs';
  info: {
    displayName: 'home_news_sec';
  };
  attributes: {
    news_slider: Schema.Attribute.Relation<'oneToMany', 'api::new.new'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedMissionSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_mission_secs';
  info: {
    displayName: 'mission_sec';
  };
  attributes: {
    text: Schema.Attribute.Text;
  };
}

export interface SharedProductionHeroSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_production_hero_secs';
  info: {
    displayName: 'production_hero_sec';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images', true>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedProductionTrustSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_production_trust_secs';
  info: {
    displayName: 'production_trust_sec';
  };
  attributes: {
    stats: Schema.Attribute.Component<'items.about-stat-item', true>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedStructureSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_structure_secs';
  info: {
    displayName: 'structure_sec';
  };
  attributes: {
    items: Schema.Attribute.Component<'items.structure-item', true>;
    show_logo: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'items.about-stat-item': ItemsAboutStatItem;
      'items.about-text-item': ItemsAboutTextItem;
      'items.certeficat-item': ItemsCerteficatItem;
      'items.contact-item-sec': ItemsContactItemSec;
      'items.contacts-widget-item': ItemsContactsWidgetItem;
      'items.cycle-slide': ItemsCycleSlide;
      'items.faq-item': ItemsFaqItem;
      'items.footer-contact-item': ItemsFooterContactItem;
      'items.list-item': ItemsListItem;
      'items.slider-photo-item': ItemsSliderPhotoItem;
      'items.stat-item': ItemsStatItem;
      'items.structure-item': ItemsStructureItem;
      'items.text-block': ItemsTextBlock;
      'items.time-work-item': ItemsTimeWorkItem;
      'shared.about-hero-sec': SharedAboutHeroSec;
      'shared.about-stats-sec': SharedAboutStatsSec;
      'shared.about-story-sec': SharedAboutStorySec;
      'shared.contacts': SharedContacts;
      'shared.contacts-sec-component-list': SharedContactsSecComponentList;
      'shared.faq-sec': SharedFaqSec;
      'shared.hero-about-sec': SharedHeroAboutSec;
      'shared.home-cycle-sec': SharedHomeCycleSec;
      'shared.home-hero-sec': SharedHomeHeroSec;
      'shared.home-news-sec': SharedHomeNewsSec;
      'shared.mission-sec': SharedMissionSec;
      'shared.production-hero-sec': SharedProductionHeroSec;
      'shared.production-trust-sec': SharedProductionTrustSec;
      'shared.structure-sec': SharedStructureSec;
    }
  }
}
