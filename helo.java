import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.*;
import org.apache.hadoop.mapreduce.*;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

public class MatrixMultiplication {

    public static class MatrixMapper
        extends Mapper<LongWritable, Text, Text, Text> {

        public void map(LongWritable key, Text value, Context context)
            throws IOException, InterruptedException {

            String[] data = value.toString().split(",");

            String matrix = data[0];
            int i = Integer.parseInt(data[1]);
            int j = Integer.parseInt(data[2]);
            int val = Integer.parseInt(data[3]);

            for (int k = 0; k < 2; k++) {

                if (matrix.equals("A")) {
                    context.write(
                        new Text(i + "," + k),
                        new Text("A," + j + "," + val)
                    );
                } else {
                    context.write(
                        new Text(k + "," + j),
                        new Text("B," + i + "," + val)
                    );
                }
            }
        }
    }

    public static class MatrixReducer
        extends Reducer<Text, Text, Text, IntWritable> {

        public void reduce(Text key, Iterable<Text> values,
            Context context)
            throws IOException, InterruptedException {

            int[] a = new int[2];
            int[] b = new int[2];

            for (Text v : values) {
                String[] parts = v.toString().split(",");

                int index = Integer.parseInt(parts[1]);
                int val = Integer.parseInt(parts[2]);

                if (parts[0].equals("A"))
                    a[index] = val;
                else
                    b[index] = val;
            }

            int sum = 0;

            for (int k = 0; k < 2; k++)
                sum += a[k] * b[k];

            context.write(key, new IntWritable(sum));
        }
    }

    public static void main(String[] args) throws Exception {

        Configuration conf = new Configuration();

        Job job = Job.getInstance(conf, "Matrix Multiplication");

        job.setJarByClass(MatrixMultiplication.class);

        job.setMapperClass(MatrixMapper.class);
        job.setReducerClass(MatrixReducer.class);

        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(Text.class);

        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(Text.class);

        FileInputFormat.addInputPath(job, new Path(args[0]));
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

        System.exit(job.waitForCompletion(true) ? 0 : 1);
    }
}