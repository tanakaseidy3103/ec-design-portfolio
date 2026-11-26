// 商品詳細ページのデータ（架空ブランド・架空商品）
// 実務の「データ更新」を想定し、価格や期間などの可変情報はすべてこのファイルに集約しています。

export type Variation = {
  id: string;
  label: string;
  note: string;
  price: number;
  /** 比較対照価格（当店通常価格） */
  regular: number;
};

export type Review = { name: string; age: string; skin: string; rating: number; title: string; body: string; date: string };

export const product = {
  shopName: 'MIZUHA 公式ショップ',
  code: 'mz-serum-030',
  name: '【公式】MIZUHA モイストリペア セラム 30mL 美容液 ヒアルロン酸 セラミド 保湿 乾燥肌 敏感肌 無香料 日本製',
  catchCopy: '＼冬の保湿フェア／ 期間限定30%OFF＋ポイント10倍',
  /** セール終了日時（日本時間） */
  saleEnd: '2026-12-11T01:59:00+09:00',
  salePeriod: '2026年12月4日(金) 20:00 〜 12月11日(金) 1:59',
  rating: 4.6,
  reviewCount: 1248,
  pointRate: 10,
  images: [
    { src: 'assets/products/serum-01-main.svg', alt: 'MIZUHA モイストリペア セラム 30mL 商品画像' },
    { src: 'assets/products/serum-02-sale.svg', alt: '期間限定価格 3,480円 30%OFF 送料無料 ポイント10倍' },
    { src: 'assets/products/serum-03-benefits.svg', alt: '3つのうるおいポイント' },
    { src: 'assets/products/serum-04-ingredients.svg', alt: 'こだわりの美容成分とフリー処方' },
    { src: 'assets/products/serum-05-howto.svg', alt: 'おすすめの使い方 3ステップ' },
    { src: 'assets/products/serum-06-specs.svg', alt: '商品仕様（サイズ・内容量）' },
  ],
  variations: [
    { id: 'single', label: '単品 30mL', note: '送料無料', price: 3480, regular: 4980 },
    { id: 'set2', label: '2本セット', note: '1本あたり3,290円', price: 6580, regular: 9960 },
    { id: 'sub', label: '定期便（毎月お届け）', note: '初回限定・いつでも解約OK', price: 2980, regular: 4980 },
  ] satisfies Variation[],
  specs: [
    ['商品名', 'MIZUHA モイストリペア セラム'],
    ['内容量', '30mL（約1〜2ヶ月分）'],
    ['区分', '化粧品'],
    ['全成分', '水、グリセリン、BG、ペンチレングリコール、ヒアルロン酸Na、加水分解ヒアルロン酸、アセチルヒアルロン酸Na、セラミドNP、セラミドAP、スクワラン、ツボクサエキス、アロエベラ葉エキス、カルボマー、水酸化K、フェノキシエタノール'],
    ['使用方法', '洗顔後、化粧水で肌をととのえたあと、1〜2滴を手のひらに取り、顔全体になじませてください。'],
    ['使用上の注意', 'お肌に異常が生じていないかよく注意して使用してください。お肌に合わないときはご使用をおやめください。'],
    ['製造国', '日本'],
    ['販売元', '株式会社ミズハ（架空）'],
    ['広告文責', '株式会社ミズハ 03-0000-0000（架空）'],
  ] as const,
  reviews: [
    { name: 'mo**さん', age: '30代', skin: '乾燥肌', rating: 5, title: '朝までしっとりが続きます', body: 'とろみがあるのにベタつかず、翌朝の肌がやわらかいです。セールでまとめ買いしました。', date: '2026/11/18' },
    { name: 'ha**さん', age: '40代', skin: '混合肌', rating: 5, title: '無香料なのがうれしい', body: '香りが苦手なので無香料は助かります。スポイトで量を調整しやすいのも良いです。', date: '2026/11/09' },
    { name: 'yu**さん', age: '20代', skin: '敏感肌', rating: 4, title: 'リピートしています', body: '季節の変わり目でも使えています。もう少し大容量があれば嬉しいです。', date: '2026/10/27' },
  ] satisfies Review[],
  ratingBreakdown: [72, 19, 6, 2, 1],
  related: [
    { src: 'assets/products/lotion-thumb.svg', name: 'MIZUHA モイストローション 150mL', price: 2680, regular: 3480 },
    { src: 'assets/products/cream-thumb.svg', name: 'MIZUHA モイストクリーム 50g', price: 3280, regular: 4380 },
    { src: 'assets/products/serum-thumb.svg', name: 'MIZUHA モイストリペア セラム 2本セット', price: 6580, regular: 9960 },
  ],
};

export const yen = (n: number) => n.toLocaleString('ja-JP');
export const offRate = (price: number, regular: number) => Math.floor((1 - price / regular) * 100);
