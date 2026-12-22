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

export interface ItemsProdSliderOtem extends Struct.ComponentSchema {
  collectionName: 'components_items_prod_slider_otems';
  info: {
    displayName: 'prod_slider_otem';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ItemsProductPlantItem extends Struct.ComponentSchema {
  collectionName: 'components_items_product_plant_items';
  info: {
    displayName: 'product-plant-item';
  };
  attributes: {
    img: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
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

export interface ProductsCompareItem extends Struct.ComponentSchema {
  collectionName: 'components_products_compare_items';
  info: {
    displayName: 'compare_item';
  };
  attributes: {
    compare_item_list: Schema.Attribute.Component<
      'products.prod-spec-list',
      true
    >;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface ProductsFeaturesItem extends Struct.ComponentSchema {
  collectionName: 'components_products_features_items';
  info: {
    displayName: 'features_item';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface ProductsProdCompareItemV2 extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_compare_item_v2s';
  info: {
    displayName: 'prod_compare_item_v2';
  };
  attributes: {
    compare_list: Schema.Attribute.Component<'items.list-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface ProductsProdCompareSecV1 extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_compare_sec_v1s';
  info: {
    displayName: 'prod_compare_sec_v1';
  };
  attributes: {
    compare_item: Schema.Attribute.Component<'products.compare-item', false>;
    compare_item_negative: Schema.Attribute.Component<
      'products.compare-item',
      false
    >;
    title_sec: Schema.Attribute.String;
  };
}

export interface ProductsProdCompareV2 extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_compare_v2s';
  info: {
    displayName: 'prod_compare_v2';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    prod_compare_item_1: Schema.Attribute.Component<
      'products.prod-compare-item-v2',
      false
    >;
    prod_compare_item_2: Schema.Attribute.Component<
      'products.prod-compare-item-v2',
      false
    >;
    title_section: Schema.Attribute.String;
  };
}

export interface ProductsProdFeaturesSec extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_features_secs';
  info: {
    displayName: 'prod_features_sec';
  };
  attributes: {
    features_item_1: Schema.Attribute.Component<
      'products.features-item',
      false
    >;
    features_item_2: Schema.Attribute.Component<
      'products.features-item',
      false
    >;
    features_item_3: Schema.Attribute.Component<
      'products.features-item',
      false
    >;
    features_item_4: Schema.Attribute.Component<
      'products.features-item',
      false
    >;
    features_item_5: Schema.Attribute.Component<
      'products.features-item',
      false
    >;
    sec_text: Schema.Attribute.Text;
    sec_title: Schema.Attribute.String;
  };
}

export interface ProductsProdHero extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_heroes';
  info: {
    displayName: 'prod_hero';
  };
  attributes: {
    btn_2_file: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    btn_text_1: Schema.Attribute.String;
    btn_text_2: Schema.Attribute.String;
    nav_tabs: Schema.Attribute.Component<'products.prod-hero-nav', false>;
    slider_image: Schema.Attribute.Component<
      'products.prod-slider-hero',
      false
    >;
    slider_title: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface ProductsProdHeroNav extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_hero_navs';
  info: {
    displayName: 'prod_hero_nav';
  };
  attributes: {
    tab_1_link: Schema.Attribute.String;
    tab_1_title: Schema.Attribute.String;
    tab_2_link: Schema.Attribute.String;
    tab_2_title: Schema.Attribute.String;
    tab_3_link: Schema.Attribute.String;
    tab_3_title: Schema.Attribute.String;
  };
}

export interface ProductsProdSliderHero extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_slider_heroes';
  info: {
    displayName: 'prod_slider_hero';
  };
  attributes: {
    images: Schema.Attribute.Media<'images', true>;
  };
}

export interface ProductsProdSpecBox extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_spec_boxes';
  info: {
    displayName: 'prod_spec_box';
  };
  attributes: {
    text: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface ProductsProdSpecList extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_spec_lists';
  info: {
    displayName: 'prod_spec_list';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface ProductsProdSpecsSecV1 extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_specs_sec_v1s';
  info: {
    displayName: 'prod_specs_sec_v1';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    price_list_text: Schema.Attribute.String;
    prod_spec_box_1: Schema.Attribute.Component<
      'products.prod-spec-box',
      false
    >;
    prod_spec_box_2: Schema.Attribute.Component<
      'products.prod-spec-box',
      false
    >;
    prod_spec_list: Schema.Attribute.Component<'products.prod-spec-list', true>;
    title: Schema.Attribute.String;
  };
}

export interface ProductsProdTypesSec extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_types_secs';
  info: {
    displayName: 'prod_types_sec';
  };
  attributes: {
    prod_types_slider: Schema.Attribute.Component<
      'products.prod-types-slider',
      true
    >;
    text: Schema.Attribute.Text;
    title_sec: Schema.Attribute.String;
  };
}

export interface ProductsProdTypesSecV2 extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_types_sec_v2s';
  info: {
    displayName: 'prod_types_sec_v2';
  };
  attributes: {
    slider_types_v2: Schema.Attribute.Component<
      'products.slider-types-v2',
      true
    >;
    text_sec: Schema.Attribute.Text;
    title_sec: Schema.Attribute.String;
  };
}

export interface ProductsProdTypesSlider extends Struct.ComponentSchema {
  collectionName: 'components_products_prod_types_sliders';
  info: {
    displayName: 'prod_types_slider';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
    values: Schema.Attribute.Text;
  };
}

export interface ProductsSliderTypesV2 extends Struct.ComponentSchema {
  collectionName: 'components_products_slider_types_v2s';
  info: {
    displayName: 'slider_types_v2';
  };
  attributes: {
    description: Schema.Attribute.Text;
    img: Schema.Attribute.Media<'images'>;
    slider_types_v2_value_item: Schema.Attribute.Component<
      'products.slider-types-v2-value-item',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface ProductsSliderTypesV2ValueItem extends Struct.ComponentSchema {
  collectionName: 'components_products_slider_types_v2_value_items';
  info: {
    displayName: 'slider_types_v2_value_item';
  };
  attributes: {
    title: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface ProductsTrustSec extends Struct.ComponentSchema {
  collectionName: 'components_products_trust_secs';
  info: {
    displayName: 'trust_sec';
  };
  attributes: {
    box_1_text: Schema.Attribute.String;
    box_1_title: Schema.Attribute.String;
    box_2_text: Schema.Attribute.String;
    box_2_title: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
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

export interface SharedProductsSec extends Struct.ComponentSchema {
  collectionName: 'components_shared_products_secs';
  info: {
    displayName: 'products_sec';
  };
  attributes: {
    prod_slider_items: Schema.Attribute.Component<
      'items.prod-slider-otem',
      true
    >;
    title_section: Schema.Attribute.String;
  };
}

export interface SharedSeoHreflang extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo_hreflangs';
  info: {
    displayName: 'seo_hreflang';
  };
  attributes: {
    hreflang: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface SharedSeoPage extends Struct.ComponentSchema {
  collectionName: 'components_shared_seo_pages';
  info: {
    displayName: 'seo_page';
    icon: 'alien';
  };
  attributes: {
    article_expiration_time: Schema.Attribute.DateTime;
    article_modified_time: Schema.Attribute.DateTime;
    article_published_time: Schema.Attribute.DateTime;
    article_section: Schema.Attribute.String;
    article_tags: Schema.Attribute.Text;
    author: Schema.Attribute.String;
    canonical_url: Schema.Attribute.Text;
    og_description: Schema.Attribute.Text;
    og_image: Schema.Attribute.Media<'images'>;
    og_image_alt: Schema.Attribute.String;
    og_locale: Schema.Attribute.String;
    og_site_name: Schema.Attribute.String;
    og_title: Schema.Attribute.String;
    og_type: Schema.Attribute.Enumeration<
      ['website', 'article', 'product', 'profile']
    >;
    og_url: Schema.Attribute.Text;
    seo_description: Schema.Attribute.String;
    seo_keywords: Schema.Attribute.String;
    seo_title: Schema.Attribute.String;
    structured_data: Schema.Attribute.JSON;
    twitter_card: Schema.Attribute.Enumeration<
      ['summary', 'summary_large_image']
    >;
    twitter_creator: Schema.Attribute.String;
    twitter_description: Schema.Attribute.Text;
    twitter_image: Schema.Attribute.Media<'images'>;
    twitter_image_alt: Schema.Attribute.String;
    twitter_site: Schema.Attribute.String;
    twitter_title: Schema.Attribute.String;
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
      'items.prod-slider-otem': ItemsProdSliderOtem;
      'items.product-plant-item': ItemsProductPlantItem;
      'items.slider-photo-item': ItemsSliderPhotoItem;
      'items.stat-item': ItemsStatItem;
      'items.structure-item': ItemsStructureItem;
      'items.text-block': ItemsTextBlock;
      'items.time-work-item': ItemsTimeWorkItem;
      'products.compare-item': ProductsCompareItem;
      'products.features-item': ProductsFeaturesItem;
      'products.prod-compare-item-v2': ProductsProdCompareItemV2;
      'products.prod-compare-sec-v1': ProductsProdCompareSecV1;
      'products.prod-compare-v2': ProductsProdCompareV2;
      'products.prod-features-sec': ProductsProdFeaturesSec;
      'products.prod-hero': ProductsProdHero;
      'products.prod-hero-nav': ProductsProdHeroNav;
      'products.prod-slider-hero': ProductsProdSliderHero;
      'products.prod-spec-box': ProductsProdSpecBox;
      'products.prod-spec-list': ProductsProdSpecList;
      'products.prod-specs-sec-v1': ProductsProdSpecsSecV1;
      'products.prod-types-sec': ProductsProdTypesSec;
      'products.prod-types-sec-v2': ProductsProdTypesSecV2;
      'products.prod-types-slider': ProductsProdTypesSlider;
      'products.slider-types-v2': ProductsSliderTypesV2;
      'products.slider-types-v2-value-item': ProductsSliderTypesV2ValueItem;
      'products.trust-sec': ProductsTrustSec;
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
      'shared.products-sec': SharedProductsSec;
      'shared.seo-hreflang': SharedSeoHreflang;
      'shared.seo-page': SharedSeoPage;
      'shared.structure-sec': SharedStructureSec;
    }
  }
}
