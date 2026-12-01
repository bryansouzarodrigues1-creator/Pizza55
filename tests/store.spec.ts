import {test,expect} from '@playwright/test';
test('mobile: abertura, oferta, pedido individual, carrinho e avaliação',async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('#p55-intro')).toHaveAttribute('aria-hidden','false');
 await page.getByRole('button',{name:'Pular abertura'}).click();
 await expect(page.locator('#p55-intro')).toHaveAttribute('aria-hidden','true');
 await expect(page.getByRole('heading',{name:/O marketing é ruim\.\s*Mas a pizza é boa\./})).toBeVisible();
 const logo=page.locator('.brand img');await expect(logo).toHaveAttribute('src','/photos/logo-pizza55.webp');await expect.poll(()=>logo.evaluate((x:HTMLImageElement)=>x.naturalWidth)).toBeGreaterThan(0);
 const hero=page.locator('.hero-visual img');await expect(hero).toBeVisible();await expect.poll(()=>hero.evaluate((x:HTMLImageElement)=>x.naturalWidth)).toBeGreaterThan(0);
 await page.locator('#cardapio').getByRole('button',{name:'Pedir Combo 55',exact:true}).click();
 await expect(page.getByRole('dialog')).toBeVisible();
 await page.route('https://wa.me/**',route=>route.fulfill({body:'WhatsApp simulado; nenhuma mensagem enviada'}));
 const nav=page.waitForURL('https://wa.me/**');await page.getByRole('button',{name:/Pedir no WhatsApp/}).click();await nav;const direct=new URL(page.url());expect(direct.pathname).toBe('/5522997720599');expect(direct.searchParams.get('text')).toContain('1x Combo 55');expect(direct.searchParams.get('text')).toContain('55,00');
 await page.goto('/');await page.getByRole('button',{name:'Pular abertura'}).click();
 await page.locator('#cardapio').getByRole('button',{name:'Pedir Combo 55',exact:true}).click();
 await page.getByRole('button',{name:'Aumentar',exact:true}).click();await page.getByRole('button',{name:/Adicionar ao carrinho/}).click();
 const cart=page.getByRole('link',{name:/Enviar carrinho no WhatsApp/});await expect(cart).toBeVisible();const url=new URL((await cart.getAttribute('href'))!);expect(url.searchParams.get('text')).toContain('2x Combo 55');expect(url.searchParams.get('text')).toContain('110,00');await page.getByRole('button',{name:'Fechar',exact:true}).click();
 await expect(page.getByRole('link',{name:/Avaliar no Google/}).last()).toHaveAttribute('href',/writereview/);
 await page.getByRole('button',{name:'Rever abertura'}).click();await expect(page.locator('#p55-intro')).toHaveAttribute('aria-hidden','false');await expect(page.locator('#p55-intro')).toHaveAttribute('aria-hidden','true',{timeout:4000});
 for(const selector of ['.pairing-photo img','.delivery-campaign img']){const img=page.locator(selector);await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate((x:HTMLImageElement)=>x.naturalWidth)).toBeGreaterThan(0);}
 await page.screenshot({path:'test-results/mobile-store.png',fullPage:true});
});
test('acessibilidade: movimento reduzido e painel local',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');await expect(page.locator('#p55-intro')).toBeHidden();await expect(page.locator('#cardapio')).toBeVisible();await page.goto('/admin');await expect(page.getByRole('heading',{name:'Controle a sua vitrine.'})).toBeVisible();await expect(page.getByRole('button',{name:'Novo produto'})).toBeVisible();
});
