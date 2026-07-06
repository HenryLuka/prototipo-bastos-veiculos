const fs = require('fs');

const indexHtmlPath = 'c:\\\\Users\\\\Aspire 5\\\\Desktop\\\\protótipo bastos veículos\\\\index.html';
const estoqueHtmlPath = 'c:\\\\Users\\\\Aspire 5\\\\Desktop\\\\protótipo bastos veículos\\\\estoque.html';

let indexContent = fs.readFileSync(indexHtmlPath, 'utf8');
let estoqueContent = fs.readFileSync(estoqueHtmlPath, 'utf8');

const filtersHtml = `
      <!-- Search & Filters -->
      <section class="filters-section premium-filters">
        <div class="container">
          <div class="filters-container glass-panel">
            <!-- Brands Row -->
            <div class="brands-row">
              <label class="brand-btn active">
                <input type="radio" name="marca" value="hyundai" checked>
                <img src="https://bastosveiculos.com.br/assets/img/brand/hyundai.png" alt="Hyundai">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="vw">
                <img src="https://bastosveiculos.com.br/assets/img/brand/volkswagen.png" alt="VW">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="chery">
                <img src="https://bastosveiculos.com.br/assets/img/brand/chery.png" alt="Chery">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="renault">
                <img src="https://bastosveiculos.com.br/assets/img/brand/renault.png" alt="Renault">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="nissan">
                <img src="https://bastosveiculos.com.br/assets/img/brand/nissan.png" alt="Nissan">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="honda">
                <img src="https://bastosveiculos.com.br/assets/img/brand/honda.png" alt="Honda">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="peugeot">
                <img src="https://bastosveiculos.com.br/assets/img/brand/peugeot.png" alt="Peugeot">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="fiat">
                <img src="https://bastosveiculos.com.br/assets/img/brand/fiat.png" alt="Fiat">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="mitsubishi">
                <img src="https://bastosveiculos.com.br/assets/img/brand/mitsubishi.png" alt="Mitsubishi">
              </label>
              <label class="brand-btn">
                <input type="radio" name="marca" value="chevrolet">
                <img src="https://bastosveiculos.com.br/assets/img/brand/chevrolet.png" alt="Chevrolet">
              </label>
            </div>
            
            <!-- Inputs Row -->
            <form class="search-form-row premium-inputs">
              <div class="filter-col flex-2">
                <label>Modelo</label>
                <div class="select-wrapper">
                  <select class="premium-select"><option>Qualquer modelo</option></select>
                </div>
              </div>
              <div class="filter-col">
                <label>Ano De</label>
                <div class="select-wrapper">
                  <select class="premium-select"><option>Selecione</option></select>
                </div>
              </div>
              <div class="filter-col">
                <label>Ano Até</label>
                <div class="select-wrapper">
                  <select class="premium-select"><option>Selecione</option></select>
                </div>
              </div>
              <div class="filter-col">
                <label>Preço De</label>
                <div class="select-wrapper">
                  <select class="premium-select"><option>Selecione</option></select>
                </div>
              </div>
              <div class="filter-col">
                <label>Preço Até</label>
                <div class="select-wrapper">
                  <select class="premium-select"><option>Selecione</option></select>
                </div>
              </div>
              <div class="filter-col btn-col">
                <button type="submit" class="btn btn-search-premium">
                  <span>Buscar</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

`;

const carGridHtml = `
          <div class="car-grid">
            <!-- Car Card 1 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2022/2023</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Porsche 911 Carrera</h3>
                <p class="car-version">3.0 H6 BITURBO GASOLINA CABRIOLET</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 12.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 890.000</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>

            <!-- Car Card 2 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2021/2022</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">BMW 320i M Sport</h3>
                <p class="car-version">2.0 16V TURBO ACTIVE FLEX 4P</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 34.500 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 275.900</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>

            <!-- Car Card 3 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1550133730-695473e5ea47?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2020/2020</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Mercedes-Benz C 300</h3>
                <p class="car-version">2.0 SPORT GASOLINA 4P AUTOMÁTICO</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 45.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 289.000</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>
            
            <!-- Car Card 4 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2023/2023</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">VW Nivus Highline</h3>
                <p class="car-version">1.0 200 TSI FLEX AUTOMÁTICO</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 5.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 138.900</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>

            <!-- Car Card 5 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2022/2023</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Range Rover Evoque</h3>
                <p class="car-version">2.0 P250 FLEX SE AUTOMÁTICO</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 21.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 349.900</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>

            <!-- Car Card 6 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2023/2024</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Audi Q5</h3>
                <p class="car-version">2.0 TFSI GASOLINA PRESTIGE S TRONIC</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 8.500 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 385.000</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>
            
            <!-- Car Card 7 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2022/2022</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Jeep Compass</h3>
                <p class="car-version">1.3 T270 TURBO FLEX LIMITED AUTOMÁTICO</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 28.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 168.900</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>

            <!-- Car Card 8 -->
            <article class="car-card" onclick="window.location.href='/veiculo.html'" style="cursor: pointer;">
              <div class="car-image">
                <img src="https://images.unsplash.com/photo-1559404286-9a29a00a297e?auto=format&fit=crop&q=80&w=800" alt="Carro">
                <span class="car-year">2023/2023</span>
              </div>
              <div class="car-content">
                <h3 class="car-title">Toyota Hilux</h3>
                <p class="car-version">2.8 D-4D TURBO DIESEL SRX 4X4 AUTOMÁTICO</p>
                <div class="car-features">
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 15.000 km</span>
                  <span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> Automático</span>
                </div>
                <div class="car-footer">
                  <div class="car-price">R$ 295.000</div>
                  <a href="/veiculo.html" class="btn-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg></a>
                </div>
              </div>
            </article>
          </div>`;

if (!indexContent.includes('class="filters-section premium-filters"')) {
    indexContent = indexContent.replace('      <!-- Featured Inventory -->', filtersHtml + '      <!-- Featured Inventory -->');
}

const carGridRegex = /<div class="car-grid">[\\s\\S]*?<\\/div>\\s*<\\/div>\\s*<\\/section>/;

indexContent = indexContent.replace(carGridRegex, carGridHtml + '\\n        </div>\\n      </section>');
estoqueContent = estoqueContent.replace(carGridRegex, carGridHtml + '\\n        </div>\\n      </section>');

fs.writeFileSync(indexHtmlPath, indexContent);
fs.writeFileSync(estoqueHtmlPath, estoqueContent);
console.log('Successfully updated index.html and estoque.html');
