"""Dataset binding and read-only browser observations for the checkout demo."""

import json
from pathlib import Path


DATASET = Path(__file__).resolve().parents[1] / 'data' / 'checkout-cases.json'


def load_checkout_data():
    return json.loads(DATASET.read_text(encoding='utf-8'))


def checkout_expected(data, case):
    products = sorted(data['products'], key=lambda product: product['name'])
    cart_items = [
        {**product, 'line_total_vnd': product['unit_price_vnd'] * product['quantity']}
        for product in products
    ]
    total = sum(item['line_total_vnd'] for item in cart_items)
    payable = total - case['discount_vnd']
    expected = data['expected']
    return {
        'login': expected['login'],
        'cart': {'path': expected['cart_path'], 'items': cart_items,
                 'row_count': len(cart_items), 'total_vnd': total},
        'checkout': {
            'path': expected['checkout_path'], 'heading': expected['checkout_heading'],
            'items': [{key: value for key, value in item.items() if key != 'unit_price_vnd'}
                      for item in cart_items],
            'total_vnd': total,
        },
        'total_read_only': expected['total_read_only'],
        'coupon': {'discount_vnd': case['discount_vnd'], 'payable_vnd': payable},
        'confirmation': expected['confirmation'],
        'saved_order': {'total_vnd': payable, 'status': expected['order_status']},
        'empty_cart': expected['empty_cart'],
    }


def observe_checkout(js, stage, order_id=None):
    """Read an assertion's actual value from the attached browser tab."""
    if stage == 'saved_order':
        return js(f'''(() => {{
            const vnd = {VND};
            const order = Array.from(document.querySelectorAll('main tbody tr'))
                .find(row => row.cells[0]?.textContent.trim() === {json.dumps(f'#{order_id}')});
            return order ? {{total_vnd: vnd(order.cells[2].textContent),
                status: order.cells[3].textContent.trim()}} : null;
        }})()''')
    return js(f'(() => {{ const vnd = {VND}; {OBSERVATIONS[stage]} }})()')


VND = r'''(text) => {
    const amount = text?.trim().replace(/\s*(?:₫|VND)$/, '').trim();
    if (!amount || !/^-?(?:\d+|\d{1,3}(?:[.,\s]\d{3})+)$/.test(amount)) return null;
    return Number(amount.replace(/[.,\s]/g, ''));
}'''

OBSERVATIONS = {
    'login': """return {path: location.pathname,
        greeting: document.querySelector('header a[href="/profile"]')?.textContent.trim() ?? null};""",
    'cart': """const rows = [...document.querySelectorAll('main tbody tr')];
        const total = [...document.querySelectorAll('main div')]
            .find(node => node.firstChild?.textContent.trim().startsWith('Tổng tạm tính:'));
        return {path: location.pathname, row_count: rows.length, total_vnd: vnd(total?.querySelector('span')?.textContent),
            items: rows.map(({cells}) => ({name: cells[0].textContent.trim(), unit_price_vnd: vnd(cells[1].textContent),
                quantity: Number(cells[2].textContent), line_total_vnd: vnd(cells[3].textContent)}))
                .sort((a, b) => (a.name > b.name) - (a.name < b.name))};""",
    'checkout': r"""return {path: location.pathname,
        heading: document.querySelector('main h2')?.textContent.trim() ?? null,
        total_vnd: vnd(document.querySelector('main input[type="number"]')?.value),
        items: [...document.querySelectorAll('main ul li')].map(item => {
            const match = item.textContent.trim().match(/^(.*?) x (\d+)\s*—\s*(.+)$/);
            return match ? {name: match[1], quantity: Number(match[2]), line_total_vnd: vnd(match[3])}
                : {name: item.textContent.trim()};
        }).sort((a, b) => (a.name > b.name) - (a.name < b.name))};""",
    'total_read_only': """return document.querySelector('main input[type="number"]')?.readOnly ?? null;""",
    'coupon': """const savings = [...document.querySelectorAll('main p')]
            .find(node => node.textContent.trim().startsWith('Tiết kiệm:'));
        const total = [...document.querySelectorAll('main span')]
            .find(node => node.textContent.trim().startsWith('Tổng thanh toán:'));
        return {discount_vnd: vnd(savings?.querySelector('strong')?.textContent),
            payable_vnd: vnd(total?.textContent.split(':').at(-1))};""",
    'confirmation': """return document.querySelector('main h2')?.textContent.trim() ?? null;""",
    'empty_cart': """return {heading: document.querySelector('main h2')?.textContent.trim() ?? null,
        row_count: document.querySelectorAll('main tbody tr').length};""",
}
