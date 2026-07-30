class FieldSet {
	constructor(sentence) {
		this.div = createDiv();
		this.div.id("fieldSet-" + random(0, 1.0));
		this.div.class("fieldSet");
		this.div.parent(fieldContainerName);
		this.sentence = sentence;
		this.fields = new Array(0);
		this.addBt = createButton("add");
		this.addBt.class("fieldButton");
		this.minusBt = createButton("delete");
		this.minusBt.class("fieldButton");
		this.x = 0;
		this.y = 0;
		if (sentence.meishis.length > 0) {
			for (let i = 0; i < sentence.meishis.length; i++) {
				this.makeField();
			}
		} else {
			this.makeField();
		}
		this.setFields();
		print(this.div);
		this.addBt.parent(this.div);
		this.minusBt.parent(this.div);
		this.h = 0; /*このthis.hをどこに使ってるのかがわからない
		→sketch内のaddBtPressedでlastSet.hで使ってる*/
	}
	setPosition(x, y) {
		this.x = x;
		this.y = y;
		this.h = 0;
		for (let i = 0; i < this.fields.length; i++) {
			let field = this.fields[i];
			field.setPosition(this.x, this.y + i * 30);
		}
		this.addBt.position(this.x, this.y + this.fields.length * 30);
		this.minusBt.position(this.x + 40, this.y + this.fields.length * 30);
		this.measureHeight();
	}
	measureHeight() {
		this.h = this.addBt.y + this.addBt.height - this.y;
		print(this.h);
	}
	makeField() {
		let id = this.fields.length;
		let field = new FieldGroup(id, this.div);
		field.setPosition(this.x, this.y + this.fields.length * 30);
		field.setAction(this.fieldInputChanged.bind(this));
		this.fields.push(field);

		this.addBt.position(this.x, this.y + this.fields.length * 30);
		this.minusBt.position(this.x + 40, this.y + this.fields.length * 30);

		let _this = this;
		this.addBt.mousePressed(function () {
			addBtPressed(_this);
		});
		this.minusBt.mousePressed(function () {
			minusBtPressed(_this);
		});
		this.addBt.attribute("type", "button");
		this.addBt.elt.addEventListener('touchstart', function (e) {
			e.stopPropagation();
			e.preventDefault(); // ← これを追加して mousePressed の連続発火を防ぐ
			addBtPressed(_this);
		}, { passive: false }); // passive は false に変更

		this.minusBt.attribute("type", "button");
		this.minusBt.elt.addEventListener('touchstart', function (e) {
			e.stopPropagation();
			e.preventDefault(); // ← これを追加して mousePressed の連続発火を防ぐ
			minusBtPressed(_this);
		}, { passive: false });

		this.measureHeight();
	}
	setFields() {
		let fieldNum = 0;
		let lastField;
		print("setFields");
		for (let i = 0; i < this.sentence.meishis.length; i++) {
			let meishi = this.sentence.meishis[i];
			let field = this.fields[fieldNum];
			print("meishi: " + meishi.name);
			print("fieldNum: " + fieldNum);
			print("field: " + field);
			field.meishi.value(meishi.name);
			if (i < 1) { //助詞の分岐
				field.joshi.option("は", "は");
				field.joshi.option("と", "と");
				//すでに関係が決定済みなら、選択済みにする
				if (this.sentence.kankei) {
					if (this.sentence.kankei == "は") {
						field.joshi.selected("と");
					} else {
						field.joshi.selected("は");
					}
				}
			} else {
				if (!this.sentence.kankei || (this.sentence.kankei && fieldNum < this.fields.length - 1)) {
					print("関係未決定");
					if (lastField.joshi.value() == "と") {
						field.joshi.option("と", "と"); //「と」はいつでもでてくる？
						field.joshi.option("は", "は");
					} else {
						field.joshi.option("に", "に");
						field.joshi.option("から", "から");
						field.joshi.option("に対して", "に対して");
					}
					//すでに関係が決定済みなら、選択済みにする
					if (this.sentence.kankei) {
						if (this.sentence.kankei == "は") {
							field.joshi.selected("と");
						} else {
							field.joshi.selected("は");
						}
					}
				} else {
					if (fieldNum == this.fields.length - 1) { //単純にNumが0からカウントしてるのに対して長さ（数量）のカウントが1からなのの違い 最後のFieldを指す
						print("関係決定済み");
						let kankei = this.sentence.kankei;
						field.jutsugo.show();
						if (kankei == "から") {
							field.jutsugo.option("生じる", "生じる");
							field.jutsugo.option("変化する", "変化する");
						} else if (kankei == "に") {
							field.jutsugo.option("関係する", "関係する");
						} else if (kankei == "に対して") {
							field.jutsugo.option("逆である", "逆である");
							field.jutsugo.option("循環する", "循環する");
							field.jutsugo.option("影響し合う", "影響し合う");
						} else if (kankei == "は") {
							field.jutsugo.option("同じグループである", "同じグループである");
						}
						//すでに関係決定済みの場合は、joshiの選択肢を加えて、選択済みにする
						if (kankei) {
							print("kankei: " + kankei);
							if (lastField.joshi.value() == "と") {
								field.joshi.option("と", "と"); //「と」はいつでもでてくる
								field.joshi.option("は", "は");
							} else {
								field.joshi.option("に", "に");
								field.joshi.option("から", "から");
								field.joshi.option("に対して", "に対して");
							}
							field.joshi.selected(kankei);	//選択済みにする
						}
						if (this.sentence.jutsugo) {
							field.jutsugo.selected(this.sentence.jutsugo);
						}
					}
				}
			}
			fieldNum++;
			lastField = field; //lastFieldはfor文が繰り返すたびにその都度いちばん後ろのfieldに更新される
		}
		//新しいフィールドを作る
		if (lastField) {
			print("名詞:" + lastField.meishi.value());
			print("助詞:" + lastField.joshi.value());
			print("関係:" + this.sentence.kankei);
		}
		if (lastField && lastField.meishi.value() && lastField.joshi.value() && !this.sentence.kankei) { //上のループが終わったときの一番最後のやつが関係以外全部決まってたら
			//  print(lastField.meishi.value() + ", " + lastField.joshi.value());
			print("makeField");
			this.makeField();
			lastField = this.fields[this.fields.length - 1];
		}
	}

	fieldInputChanged(e) {
		//print("changed");
		let lastJoshi = "";
		for (let i = 0; i < this.fields.length; i++) {
			let field = this.fields[i];
			//    print(field);
			let meishiName = trim(field.meishi.value());		//名詞フィールドから値を取得
			//既にMeishiが存在するか調べる
			let isFound = false;
			for (let j = 0; j < sentences.length; j++) {
				let sentence = sentences[j];
				if (sentence != this.sentence) {
					let foundMeishi = sentence.searchMeishi(meishiName);
					if (foundMeishi != null) {
						isFound = true;
						print("set");
						this.sentence.setMeishi(i, foundMeishi);   //指定した番号で名詞を設定
						break;
					}
				}
			}
			//まだ存在してなければ作る
			if (isFound != true) {
				print("add");
				this.sentence.addNewMeishi(i, field.meishi.value());   //指定した番号で名詞を設定
			}
			//「と」じゃなければ関係を決定
			if (field.joshi.value()) {
				if (field.joshi.value() == "は") {
					if (this.sentence.meishis.length < 2) {
						//「は」で名詞が1つの場合は、普通とみなす
					} else {
						//「は」で名詞が2つ以上の場合は、グルーピングとみなす
						this.sentence.kankei = field.joshi.value();
					}
				} else if (field.joshi.value() == "と") {
					//「と」の時は何もしない
				} else {
					this.sentence.kankei = field.joshi.value();
				}
			}
			//述語を決定
			if (field.jutsugo.value()) {
				this.sentence.jutsugo = field.jutsugo.value();
			}
			lastJoshi = field.joshi.value();  //最後の助詞をとっておく ??

		}
		//  print(sentence);
		this.setFields();
	}
}
