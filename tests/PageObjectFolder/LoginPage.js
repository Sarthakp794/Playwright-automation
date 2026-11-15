class LoginPage{

constructor(page){
 this.page= page;
 this.SignIn=  page.locator('#login');
 this.username= page.locator('input[type="email"]');
 this.password= page.locator('input[type="password"]');

}

async goto(page){
 
    await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');

}
 async login(username, password){

    await this.username.fill(username);
await this.password.fill(password);
await this.SignIn.click();
}
}
module.exports= {LoginPage};
