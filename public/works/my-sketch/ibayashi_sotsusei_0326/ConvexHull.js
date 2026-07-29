/* 凸包を返すクラス */
class ConvexHull{
  constructor(pts, n)
  {
    this.points = null;
    //最低3点なければ何も返さない
    if (n < 3) return;

    //結果として返す凸包（点群）の初期化
    this.points = new Array(0);

    //最も左の点を探す
    let l = 0;
    for (let i = 1; i < n; i++){
      if (pts[i].x < pts[l].x){
        l = i;
      }
    }

    // 最も左の点から始め、最初の点に戻るまで反時計回りに進む。
    let p = l, q;
    do {
      // 現在の点をhullに追加
      this.points.push(pts[p]);

      //全ての点に対し、反時計回りとなる点を探す。
      //点qに最も最近訪ねた反時計回りの点を、
      //点iがqよりもより反時計回りであれば、qをiとしてアップデートする。
      q = (p + 1) % n;
      for (let i = 0; i < n; i++){
        //iが現在のqよりも反時計回りであれば、qをアップデートする
        if (this.orientation(pts[p], pts[i], pts[q]) == 2){
          q = i;
        }
      }

      //pに対して最も反時計回りなのはqとなっているので、qが「hull」に追加されるように、qを次のループのpにセットする。
      p = q;

    }while(p != l);

  }
  // （p, q, r）の3点の順序の向きを返す。
  // 0 --> p, q, rが同一線上にある
  // 1 --> 時計回り
  // 2 --> 反時計回り
  orientation(p, q, r){
    let val = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);

    if (val == 0) return 0;  //同一線上
    return (val > 0)? 1: 2; //時計回りまたは反時計回り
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

}

class Point {
  constructor(xx, yy){
    this.x = xx;
    this.y = yy;
  }
}
