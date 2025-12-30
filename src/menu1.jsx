import React from 'react'
export default class Menu1 extends React.Component{
    render(){
        return<>
        <div id="menu-section">
            <div id="menu-header">
                <h1 id="menu-title">BROWSE MENU CATEGORIES</h1>
            <div id="menu-line"></div>
        </div>

  <    div id="menu-content">
            <div id="menu-left">
            <img
                src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill"
                alt=""
            />
            <h2>EPIC BUCKET OF THE DAY</h2>
        </div>

        <div id="menu-right">
        <div className="menu-row">
            <div className="menu-card">
            <img
                src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill"
                alt=""
            />
            <h3>BOX MEALS</h3>
            </div>

            <div className="menu-card">
            <img
                src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill"
                alt=""
            />
            <h3>GOLD EDITION</h3>
            </div>
        </div>

      <div className="menu-row">
        <div className="menu-card">
          <img
            src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill"
            alt=""
          />
          <h3>VARIETY BUCKETS</h3>
        </div>

        <div className="menu-card">
          <img
            src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill"
            alt=""
          />
          <h3>VEG</h3>
        </div>
      </div>
    </div>
  </div>
</div>
        </>
    }
}
