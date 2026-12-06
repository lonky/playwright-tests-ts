import { expect, test } from "@playwright/test";


test('GET posts', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts');

    await expect(response.status()).toBe(200);
    const data = await response.json();
    [0, 1].forEach((id) => {
        expect(data[id].userId).toBeTruthy();
        expect(data[id].id).toBeTruthy();
        expect(data[id].title).toBeTruthy();
        expect(data[id].body).toBeTruthy();
    });
});

test('GET post 1', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    await expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.userId).toBe(1);
    expect(data.id).toBe(1);
    expect(data.title).toBeTruthy();
    expect(data.body).toBeTruthy();
});

test('POST create post', async ({ request }) => {
    const body_request = {
        title: "test title",
        body: "test body",
        userId: 10,
        id: 101
    }
    const response = await request.post('https://jsonplaceholder.typicode.com/posts/', { data: body_request });

    await expect(response.status()).toBe(201);
    const data = await response.json();
    expect(data.userId).toBe(10);
    expect(data.id).toBe(101);
    expect(data.title).toBe("test title");
    expect(data.body).toBe("test body");
});

test('Mock list of fruits', async ({ page }) => {
    await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async(route) => {
        const fruits = [
            {
                name: "Brick",
                id: 1
            },
            {
                name: "Table",
                id: 2
            },
            {
                name: "Floor",
                id: 3
            }
        ]

        await route.fulfill({
            status: 200,
            contentType: 'Application/json',
            json: fruits
        })
    })

    await page.goto('https://demo.playwright.dev/api-mocking/');
    await expect(page.getByText("Brick")).toBeVisible();
    await expect(page.getByText("Table")).toBeVisible();
    await expect(page.getByText("Floor")).toBeVisible();
});
