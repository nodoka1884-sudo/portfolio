/* 凹包を返すクラス */
class ConcaveHull{
  constructor(pts, k){
    this.points = null;
    let kk = max(k, 3); //kが3以上になることを保証
//    console.log("input: " + pts.length + ", k: " + k);
    let dataset = this.cleanList(pts);  //同じ点を除去。
    if(dataset.length < 3){
      console.log("最低3つ以上の異なる点が必要です")
      return null;
    }
    if(dataset.length == 3){
      console.log("3点のみの場合、ポリゴンは与えられた点群それ自体になります");
      this.points = dataset;
//      return dataset;
      return this;
    }
    kk = min(kk, dataset.length-1); //k近傍が見つけられることを保証する
    let firstPt = this.findMinYPoint(dataset);  //一番小さいy座標の点を取得
    this.points = [firstPt];  //hullの初期化。hullは単に点の配列
    let curPt = firstPt;
    dataset = this.removePoint(dataset, firstPt);
    let prevAngle = 0;
    let step = 2; //現在のステップ数。
    while(((curPt != firstPt) || (step == 2)) && dataset.length > 0){
      if(!curPt)
        return null;
      if(step == 5){
        dataset = this.addPoint(dataset, firstPt);
      }
      let kNearestPts = this.nearestPoints(dataset, curPt, kk); //k近傍の取得
      let candPts = this.sortByAngle(kNearestPts, curPt, prevAngle); //角度でソートされた候補点群
      let doesIntersect = true;
      let i = 0;
      checkIntersect:
      for(i = 0; i < candPts.length; i++){
        let lastPt;
        if(candPts[i] == firstPt){
          lastPt = 1;
        }else{
          lastPt = 0;
        }
        let j = 2;
        //既成ポリゴンとの交差判定
        doesIntersect = false;
        while(doesIntersect == false && j < this.points.length - lastPt){  //3点以上なら
          doesIntersect = this.intersectsQ(this.points[this.points.length-1], candPts[i], this.points[this.points.length-1-j], this.points[this.points.length-j]);
          j ++;
        }
        if(!doesIntersect){
          break checkIntersect;
        }
      }
      if(doesIntersect == true){
        if(kk < 20){
          return new ConcaveHull(pts, kk+1);
        }else{
        }
      }
      if(!candPts[i]){
        return null;
      }
      curPt = candPts[i];
      this.points = this.addPoint(this.points, curPt);
      if(this.points.length > 2){
        try{
          prevAngle = this.normalizeAngle(atan2(this.points[this.points.length-2].y - this.points[this.points.length-1].y, this.points[this.points.length-2].x - this.points[this.points.length-1].x));
        }catch(e){
          return null;
        }
      }
      dataset = this.removePoint(dataset, curPt);
      step ++;
    }
    let allInside = true;
    for(let i = dataset.length-1; i >= 0; i--){
      allInside = this.pointInPolygonQ(dataset[i], this.points);
      if(!allInside){
//        console.log("outlye: " + dataset[i].x + ", " + dataset[i].y);
        break;
      }
    }
    if(allInside == false){
//      console.log("outlier exists: k -> " + k);
      if(kk < 10){
        return new ConcaveHull(pts, kk+1);
      }else{
        return this;
      }
    }else{
//      console.log("all inside!");
    }
    return this;
  }
  draw(){
    if(this.points && this.points.length > 2){
      beginShape();
      let lastMidPt = new Point(
        (this.points[0].x + this.points[this.points.length-1].x)/2,
        (this.points[0].y + this.points[this.points.length-1].y)/2
      );
      vertex(lastMidPt.x, lastMidPt.y);
      for(let i = 0; i < this.points.length-1; i++){
        let midPt = new Point(
          (this.points[i].x + this.points[i+1].x) / 2,
          (this.points[i].y + this.points[i+1].y) / 2
        );
        quadraticVertex(this.points[i].x, this.points[i].y, midPt.x, midPt.y);
        lastMidPt = midPt;
      }
      lastMidPt = new Point(
        (this.points[0].x + this.points[this.points.length-1].x)/2,
        (this.points[0].y + this.points[this.points.length-1].y)/2
      );
      quadraticVertex(this.points[this.points.length-1].x, this.points[this.points.length-1].y, lastMidPt.x, lastMidPt.y);
      endShape(CLOSE);
    }
  }
  //returns true if the two given lines segments intersect each other and false otherwise
  //2つの線分が交差するならばtrue
  intersectsQ(p1, p2, p3, p4){
    let ta = (p3.x - p4.x) * (p1.y - p3.y) + (p3.y - p4.y) * (p3.x - p1.x);
    let tb = (p3.x - p4.x) * (p2.y - p3.y) + (p3.y - p4.y) * (p3.x - p2.x);
    let tc = (p1.x - p2.x) * (p3.y - p1.y) + (p1.y - p2.y) * (p1.x - p3.x);
    let td = (p1.x - p2.x) * (p4.y - p1.y) + (p1.y - p2.y) * (p1.x - p4.x);
    return tc * td < 0 && ta * tb < 0;
  }
  //returns true if the given point is inside the polygon defined by the given pts and false otherwise
  //与えられた点が、与えられたptsで定義されるポリゴンの内側にあればtrue
  pointInPolygonQ(pt, hull){
    //ある点（座標）が多角形の中にあるかを調べる
    let inside = false;
    for (let i = 0; i < hull.length; i++) {
      if (this.intersects(hull[i], hull[(i+1)%hull.length], pt.x, pt.y))
      inside = !inside;
    }
    return inside;
  }
  intersects(a, b, theX, theY) {
    if (a.y > b.y)
    return this.intersects(b, a, theX, theY);
    if (theY == a.y || theY == b.y)
    theY += 0.0001;
    if (theY > b.y || theY < a.y || theX >= max(a.x, b.x))
    return false;
    if (theX < min(a.x, b.x))
    return true;
    let red = (theY - a.y) / (float)(theX - a.x);
    let blue = (b.y - a.y) / (float)(b.x - a.x);
    return red >= blue;
  }
  //returns a vector with the k elements of listOfPoints that are closer to the given point.
  nearestPoints(pts, pt, k){
    let res = new Array();
    //k個の最近傍点を見つける
    //ptからの距離でソート
    let clone = new Array(pts.length);
    arrayCopy(pts, 0, clone, 0, pts.length);

    clone = clone.slice().sort(function(a,b){
      let distA = dist(pt.x, pt.y, a.x, a.y);
      let distB = dist(pt.x, pt.y, b.x, b.y);
      if(distA < distB) return -1;
      if(distA > distB) return 1;
      return 0;
    });

    for(let i = 0; i < k; i++){
      if(clone[i]){
        res.push(clone[i]);
      }
    }
//    print(res);
    return res;
  }
  //return the given pts sorted in descending order of angle (right-hand turn)
  //降べきの角度順でソートされた点群を返す。前回の角度を基準にして右回りで
  sortByAngle(pts, pt, prevAngle){
    pts = pts.slice().sort(function(a,b){
      let angleA = atan2(a.y - pt.y, a.x - pt.x);
      let angleB = atan2(b.y - pt.y, b.x - pt.x);
      while(angleA < prevAngle){
        angleA += PI * 2;
      }
      while(angleB < prevAngle){
        angleB += PI * 2;
      }
      angleA -= prevAngle;
      angleB -= prevAngle;
      if(angleA > angleB) return -1;
      if(angleA < angleB) return 1;
      return 0;
    });
    return pts;
  }
  //角度の範囲を0から2πに戻す
  normalizeAngle(a){
    while(a < 0){
      a += PI * 2;
    }
    return a;
  }
  addPoint(pts, pt){
    pts.push(pt);
    return pts;
  }
  removePoint(pts, pt){
    let newPts = new Array();
    for(let i = 0; i < pts.length; i++){
      if(pts[i] != pt){
        newPts.push(pts[i]);
      }
    }
    return newPts;
  }
  findMinYPoint(pts){
    let minPt = pts[0];
    for(let i = 1; i < pts.length; i++){
      let pt = pts[i];
      if(pt != minPt){
        if(pt.y < minPt.y){
          minPt = pt;
        }
      }
    }
    return minPt;
  }

  cleanList(pts){
    //todo: remove identical points
    let res = new Array();
    for(let i = 0; i < pts.length; i++){
      let pt = pts[i];
      let found = false;
      for(let j = 0; j < res.length; j++){
        let aite = res[j];
        if(pt.x == aite.x && pt.y == aite.y){
          found = true;
          break;
        }
      }
      if(!found && pt != undefined){
        res.push(pt);
      }
    }
//    console.log("cleaned from: " + pts.length + " to " + res.length);
    return res;
  }

}
