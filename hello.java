/*public class MatrixMultiplication {

    public static void main(String[] args) {

        int[][] A = {{1, 2}, {3, 4}};
        int[][] B = {{5, 6}, {7, 8}};
        int[][] C = new int[2][2];

        // Mapper
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                int sum = 0;

                for (int k = 0; k < 2; k++) {
                    sum += A[i][k] * B[k][j];
                }

                // Reducer
                C[i][j] = sum;
            }
        }

        // Print product matrix
        System.out.println("Product Matrix:");

        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                System.out.print(C[i][j] + " ");
            }
            System.out.println();
        }
    }
}

#javac MatrixMultiplication.java
#java MatrixMultiplication*/
/*I'll give you the steps for Windows 11 + Hadoop 3.4.1 + Java 17, using Command Prompt.

First, one important correction in your Java program:
job.setOutputValueClass(IntWritable.class);


Replace:
job.setOutputValueClass(Text.class);


Because your Reducer produces IntWritable.

Also, the Reducer's B-array indexing in the supplied program needs correction. Replace:
else
    b[index] = val;


with:
else
    b[1 - index] = val;


Step 1: Create project folder
Open CMD and execute:
mkdir C:\Matrix
cd C:\Matrix


Step 2: Create Java file
Create:
C:\Matrix\MatrixMultiplication.java


Paste your corrected Java program and save it.
Step 3: Create input file
Create input.txt inside C:\Matrix.

Paste:
A,0,0,1
A,0,1,2
A,1,0,3
A,1,1,4
B,0,0,5
B,0,1,6
B,1,0,7
B,1,1,8


Step 4: Check Hadoop
Open CMD:
hadoop version


It should display Hadoop 3.4.1.

If you still get the JAVA_HOME or -Xmx512m errors, fix those before proceeding.
Step 5: Compile Java program
Inside C:\Matrix, execute:
javac -cp "%HADOOP_HOME%\share\hadoop\common\*;%HADOOP_HOME%\share\hadoop\common\lib\*;%HADOOP_HOME%\share\hadoop\mapreduce\*" MatrixMultiplication.java


Step 6: Create JAR file
jar -cvf matrix.jar MatrixMultiplication*.class


Step 7: Upload input to HDFS
First, make sure HDFS is configured and running.

Create input directory:
hdfs dfs -mkdir -p /matrix/input


Upload input:
hdfs dfs -put input.txt /matrix/input/


Step 8: Run MapReduce
hadoop jar matrix.jar MatrixMultiplication /matrix/input /matrix/output


Step 9: Display output
hdfs dfs -cat /matrix/output/part-r-00000 

Important: Your next step
Since you previously encountered a JAVA_HOME error, let's verify Hadoop before compiling.

Open CMD and execute:
echo %JAVA_HOME%


hadoop version

I found the problem in your hadoop-env.cmd.

Your current line is:
set JAVA_HOME=%JAVA_HOME%


Let's replace it with your actual Java installation path.
Step 1: Change JAVA_HOME
Find this line:
set JAVA_HOME=%JAVA_HOME%


Replace it with:
set JAVA_HOME=C:\Program Files\Eclipse Adoptium\jdk-17.0.20.8-hotspot


Step 2: Save the file
Press Ctrl + S and close Notepad.
Step 3: Test Hadoop
Open a NEW Command Prompt and execute:
hadoop version


Important
If the -Xmx512m error still appears, we'll fix the Windows Hadoop startup script separately.

Send me the output of hadoop version.

*/