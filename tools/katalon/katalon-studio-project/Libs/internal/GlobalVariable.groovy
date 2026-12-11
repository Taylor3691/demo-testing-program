package internal

import com.kms.katalon.core.configuration.RunConfiguration
import com.kms.katalon.core.main.TestCaseMain


/**
 * This class is generated automatically by Katalon Studio and should not be modified or deleted.
 */
public class GlobalVariable {
     
    /**
     * <p>Profile default : Base URL of Frontend Web Application</p>
     */
    public static Object G_BaseUrl
     
    /**
     * <p>Profile default : Base URL of Backend API</p>
     */
    public static Object G_ApiUrl
     
    /**
     * <p>Profile default : Default seed user email</p>
     */
    public static Object G_DefaultUser
     
    /**
     * <p>Profile default : Default seed user password</p>
     */
    public static Object G_DefaultPassword
     
    /**
     * <p>Profile default : Standard element wait timeout in seconds</p>
     */
    public static Object G_Timeout
     

    static {
        try {
            def selectedVariables = TestCaseMain.getGlobalVariables('default')
			selectedVariables += TestCaseMain.getGlobalVariables(RunConfiguration.getExecutionProfile())
    
            G_BaseUrl = selectedVariables['G_BaseUrl']
            G_ApiUrl = selectedVariables['G_ApiUrl']
            G_DefaultUser = selectedVariables['G_DefaultUser']
            G_DefaultPassword = selectedVariables['G_DefaultPassword']
            G_Timeout = selectedVariables['G_Timeout']
            
        } catch (Exception e) {
            TestCaseMain.logGlobalVariableError(e)
        }
    }
}
